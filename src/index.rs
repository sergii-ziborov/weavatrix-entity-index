use std::collections::{BTreeMap, BTreeSet};

use fst::{Automaton, IntoStreamer, Map, MapBuilder, Streamer, automaton::Str};
use serde::{Deserialize, Serialize};

use crate::{
    error::{IndexError, Result},
    normalize::lookup_key,
    posting::PostingList,
    snapshot::{SnapshotPayload, decode_snapshot, encode_snapshot},
};

/// Compact numeric identifier for an indexed entity.
#[derive(Clone, Copy, Debug, Eq, Hash, Ord, PartialEq, PartialOrd, Serialize, Deserialize)]
pub struct EntityId(u32);

impl EntityId {
    /// Creates an entity identifier.
    #[must_use]
    pub const fn new(value: u32) -> Self {
        Self(value)
    }

    /// Returns the underlying compact integer.
    #[must_use]
    pub const fn get(self) -> u32 {
        self.0
    }
}

/// Canonical typed facet key, such as `technology:rust` or `city:tel aviv`.
#[derive(Clone, Debug, Eq, Ord, PartialEq, PartialOrd, Serialize, Deserialize)]
pub struct FacetKey(String);

impl FacetKey {
    /// Creates a normalized typed facet key.
    #[must_use]
    pub fn new(namespace: &str, value: &str) -> Self {
        Self(format!("{}:{}", lookup_key(namespace), lookup_key(value)))
    }

    /// Returns the serialized key used by snapshots and query plans.
    #[must_use]
    pub fn as_str(&self) -> &str {
        &self.0
    }
}

/// Mutable compiler for an immutable [`EntityIndex`].
#[derive(Debug)]
pub struct EntityIndexBuilder {
    entity_count: u32,
    aliases: BTreeMap<String, EntityId>,
    memberships: BTreeMap<FacetKey, BTreeSet<EntityId>>,
}

impl EntityIndexBuilder {
    /// Creates a builder for identifiers in `0..entity_count`.
    #[must_use]
    pub const fn new(entity_count: u32) -> Self {
        Self {
            entity_count,
            aliases: BTreeMap::new(),
            memberships: BTreeMap::new(),
        }
    }

    /// Adds or replaces a normalized alias mapping.
    ///
    /// # Errors
    ///
    /// Returns [`IndexError::EntityOutOfRange`] when `entity` is outside the
    /// universe declared by [`Self::new`].
    pub fn add_alias(&mut self, alias: &str, entity: EntityId) -> Result<&mut Self> {
        self.validate(entity)?;
        self.aliases.insert(lookup_key(alias), entity);
        Ok(self)
    }

    /// Adds one entity to a typed facet postings set.
    ///
    /// # Errors
    ///
    /// Returns [`IndexError::EntityOutOfRange`] when `entity` is outside the
    /// declared universe.
    pub fn add_membership(
        &mut self,
        namespace: &str,
        value: &str,
        entity: EntityId,
    ) -> Result<&mut Self> {
        self.validate(entity)?;
        self.memberships
            .entry(FacetKey::new(namespace, value))
            .or_default()
            .insert(entity);
        Ok(self)
    }

    /// Freezes dictionaries and postings into an immutable query index.
    ///
    /// # Errors
    ///
    /// Returns a dictionary error if normalized aliases cannot be compiled
    /// into the deterministic FST.
    pub fn freeze(self) -> Result<EntityIndex> {
        let mut dictionary = MapBuilder::memory();
        for (alias, entity) in self.aliases {
            dictionary.insert(alias, u64::from(entity.get()))?;
        }
        let dictionary = dictionary.into_inner()?;
        let facets = self
            .memberships
            .into_iter()
            .map(|(key, values)| {
                let posting = PostingList::from_ids(values, self.entity_count);
                (key, posting)
            })
            .collect();
        EntityIndex::from_parts(self.entity_count, dictionary, facets)
    }

    fn validate(&self, entity: EntityId) -> Result<()> {
        if entity.get() >= self.entity_count {
            return Err(IndexError::EntityOutOfRange {
                entity_id: entity.get(),
                entity_count: self.entity_count,
            });
        }
        Ok(())
    }
}

/// Immutable compiled entity dictionary and typed postings index.
pub struct EntityIndex {
    entity_count: u32,
    dictionary_bytes: Vec<u8>,
    dictionary: Map<Vec<u8>>,
    facets: BTreeMap<FacetKey, PostingList>,
}

impl std::fmt::Debug for EntityIndex {
    fn fmt(&self, formatter: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        formatter
            .debug_struct("EntityIndex")
            .field("entity_count", &self.entity_count)
            .field("alias_count", &self.dictionary.len())
            .field("facet_count", &self.facets.len())
            .finish_non_exhaustive()
    }
}

impl EntityIndex {
    fn from_parts(
        entity_count: u32,
        dictionary_bytes: Vec<u8>,
        facets: BTreeMap<FacetKey, PostingList>,
    ) -> Result<Self> {
        let dictionary = Map::new(dictionary_bytes.clone())?;
        Ok(Self {
            entity_count,
            dictionary_bytes,
            dictionary,
            facets,
        })
    }

    /// Number of addressable entities.
    #[must_use]
    pub const fn entity_count(&self) -> u32 {
        self.entity_count
    }

    /// Number of compiled facet postings sets.
    #[must_use]
    pub fn facet_count(&self) -> usize {
        self.facets.len()
    }

    /// Resolves one exact alias after Unicode-aware case normalization.
    #[must_use]
    pub fn resolve(&self, alias: &str) -> Option<EntityId> {
        self.dictionary
            .get(lookup_key(alias))
            .and_then(|value| u32::try_from(value).ok())
            .map(EntityId::new)
    }

    /// Returns up to `limit` aliases matching a prefix.
    #[must_use]
    pub fn aliases_with_prefix(&self, prefix: &str, limit: usize) -> Vec<(String, EntityId)> {
        let prefix = lookup_key(prefix);
        let automaton = Str::new(&prefix).starts_with();
        let mut stream = self.dictionary.search(automaton).into_stream();
        let mut matches = Vec::new();
        while let Some((key, value)) = stream.next() {
            if matches.len() >= limit {
                break;
            }
            if let (Ok(alias), Ok(entity)) = (std::str::from_utf8(key), u32::try_from(value)) {
                matches.push((alias.to_owned(), EntityId::new(entity)));
            }
        }
        matches
    }

    /// Returns one facet postings set.
    #[must_use]
    pub fn posting(&self, namespace: &str, value: &str) -> Option<&PostingList> {
        self.facets.get(&FacetKey::new(namespace, value))
    }

    /// Intersects all constraints, starting with the rarest postings list.
    /// Missing constraints produce an empty result without hydrating entities.
    #[must_use]
    pub fn query<'a, I>(&self, constraints: I) -> PostingList
    where
        I: IntoIterator<Item = (&'a str, &'a str)>,
    {
        let mut postings = Vec::new();
        for (namespace, value) in constraints {
            let Some(posting) = self.posting(namespace, value) else {
                return PostingList::Sparse(Vec::new());
            };
            postings.push(posting);
        }
        postings.sort_by_key(|posting| posting.len());
        let Some(first) = postings.first() else {
            return PostingList::from_ids(
                (0..self.entity_count).map(EntityId::new),
                self.entity_count,
            );
        };
        postings
            .iter()
            .skip(1)
            .fold((*first).clone(), |current, next| {
                current.intersect(next, self.entity_count)
            })
    }

    /// Unions values inside each group and intersects the groups rarest-first.
    ///
    /// This models common catalog semantics such as `(Tel Aviv OR Haifa) AND
    /// (Rust OR rust-lang)`. A group whose values are all absent makes the
    /// complete query empty.
    #[must_use]
    pub fn query_groups<N, V, I, J>(&self, groups: I) -> PostingList
    where
        N: AsRef<str>,
        V: AsRef<str>,
        I: IntoIterator<Item = (N, J)>,
        J: IntoIterator<Item = V>,
    {
        let mut postings = Vec::new();
        for (namespace, values) in groups {
            let mut group = PostingList::Sparse(Vec::new());
            for value in values {
                if let Some(posting) = self.posting(namespace.as_ref(), value.as_ref()) {
                    group = group.union(posting, self.entity_count);
                }
            }
            if group.is_empty() {
                return group;
            }
            postings.push(group);
        }
        postings.sort_by_key(PostingList::len);
        let Some(first) = postings.first() else {
            return PostingList::from_ids(
                (0..self.entity_count).map(EntityId::new),
                self.entity_count,
            );
        };
        postings
            .iter()
            .skip(1)
            .fold(first.clone(), |current, next| {
                current.intersect(next, self.entity_count)
            })
    }

    /// Encodes a deterministic checksummed `.wvix` snapshot.
    ///
    /// # Errors
    ///
    /// Returns a codec error if the snapshot cannot be serialized.
    pub fn to_snapshot(&self) -> Result<Vec<u8>> {
        encode_snapshot(&SnapshotPayload {
            entity_count: self.entity_count,
            dictionary: self.dictionary_bytes.clone(),
            facets: self.facets.clone(),
        })
    }

    /// Loads and validates a `.wvix` snapshot.
    ///
    /// # Errors
    ///
    /// Returns an error for malformed headers, unsupported versions, checksum
    /// mismatches, invalid dictionaries, or undecodable payloads.
    pub fn from_snapshot(bytes: &[u8]) -> Result<Self> {
        let payload = decode_snapshot(bytes)?;
        Self::from_parts(payload.entity_count, payload.dictionary, payload.facets)
    }
}
