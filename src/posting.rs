use roaring::RoaringBitmap;
use serde::{Deserialize, Serialize};

use crate::index::EntityId;

const SPARSE_MAX_CARDINALITY: usize = 128;
const ROARING_DENSITY_DIVISOR: usize = 4;

/// Physical representation selected for a postings set.
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub enum PostingKind {
    /// Sorted compact identifiers; best for rare facets.
    Sparse,
    /// Compressed bitmap; best for medium-density facets.
    Roaring,
    /// Flat bitset; best for very common facets.
    Dense,
}

/// Immutable adaptive set of entity identifiers.
#[derive(Clone, Debug, Serialize, Deserialize)]
pub enum PostingList {
    /// Sorted, unique identifiers.
    Sparse(Vec<u32>),
    /// Roaring-compressed identifiers.
    Roaring(RoaringBitmap),
    /// Dense bitset plus its entity universe.
    Dense {
        /// Packed 64-bit words.
        words: Vec<u64>,
        /// Number of valid identifiers in the universe.
        universe: u32,
        /// Cached cardinality.
        len: u32,
    },
}

impl PostingList {
    /// Builds a deterministic postings set and chooses its physical encoding.
    #[must_use]
    pub fn from_ids<I>(ids: I, entity_count: u32) -> Self
    where
        I: IntoIterator<Item = EntityId>,
    {
        let mut values = ids.into_iter().map(EntityId::get).collect::<Vec<_>>();
        values.sort_unstable();
        values.dedup();
        Self::from_sorted(values, entity_count)
    }

    pub(crate) fn from_sorted(values: Vec<u32>, entity_count: u32) -> Self {
        let cardinality = values.len();
        let universe = entity_count as usize;
        if cardinality <= SPARSE_MAX_CARDINALITY || cardinality.saturating_mul(100) < universe {
            return Self::Sparse(values);
        }
        if cardinality.saturating_mul(ROARING_DENSITY_DIVISOR) < universe {
            return Self::Roaring(values.into_iter().collect());
        }

        let mut words = vec![0_u64; universe.div_ceil(64)];
        for value in values {
            let index = value as usize;
            words[index / 64] |= 1_u64 << (index % 64);
        }
        Self::Dense {
            words,
            universe: entity_count,
            len: u32::try_from(cardinality)
                .expect("postings cardinality cannot exceed its u32 entity universe"),
        }
    }

    /// Returns the selected physical encoding.
    #[must_use]
    pub const fn kind(&self) -> PostingKind {
        match self {
            Self::Sparse(_) => PostingKind::Sparse,
            Self::Roaring(_) => PostingKind::Roaring,
            Self::Dense { .. } => PostingKind::Dense,
        }
    }

    /// Number of entities in this set.
    #[must_use]
    pub fn len(&self) -> usize {
        match self {
            Self::Sparse(values) => values.len(),
            Self::Roaring(values) => usize::try_from(values.len()).unwrap_or(usize::MAX),
            Self::Dense { len, .. } => *len as usize,
        }
    }

    /// Whether this set is empty.
    #[must_use]
    pub fn is_empty(&self) -> bool {
        self.len() == 0
    }

    /// Whether this set contains an entity.
    #[must_use]
    pub fn contains(&self, entity: EntityId) -> bool {
        let value = entity.get();
        match self {
            Self::Sparse(values) => values.binary_search(&value).is_ok(),
            Self::Roaring(values) => values.contains(value),
            Self::Dense {
                words, universe, ..
            } => {
                value < *universe
                    && words
                        .get(value as usize / 64)
                        .is_some_and(|word| word & (1_u64 << (value % 64)) != 0)
            }
        }
    }

    /// Returns sorted entity identifiers.
    #[must_use]
    pub fn ids(&self) -> Vec<EntityId> {
        match self {
            Self::Sparse(values) => values.iter().copied().map(EntityId::new).collect(),
            Self::Roaring(values) => values.iter().map(EntityId::new).collect(),
            Self::Dense {
                words, universe, ..
            } => (0..*universe)
                .filter(|value| words[*value as usize / 64] & (1_u64 << (*value % 64)) != 0)
                .map(EntityId::new)
                .collect(),
        }
    }

    /// Intersects two postings sets and adaptively encodes the result.
    #[must_use]
    pub fn intersect(&self, other: &Self, entity_count: u32) -> Self {
        if self.is_empty() || other.is_empty() {
            return Self::Sparse(Vec::new());
        }
        let (small, large) = if self.len() <= other.len() {
            (self, other)
        } else {
            (other, self)
        };
        let values = small
            .ids()
            .into_iter()
            .filter(|entity| large.contains(*entity))
            .map(EntityId::get)
            .collect();
        Self::from_sorted(values, entity_count)
    }

    /// Unions two postings sets and adaptively encodes the result.
    #[must_use]
    pub fn union(&self, other: &Self, entity_count: u32) -> Self {
        if self.is_empty() {
            return other.clone();
        }
        if other.is_empty() {
            return self.clone();
        }
        let mut values = self
            .ids()
            .into_iter()
            .map(EntityId::get)
            .collect::<Vec<_>>();
        values.extend(other.ids().into_iter().map(EntityId::get));
        values.sort_unstable();
        values.dedup();
        Self::from_sorted(values, entity_count)
    }
}
