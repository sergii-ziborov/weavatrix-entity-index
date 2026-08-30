//! Compile-on-change entity retrieval for graph-backed applications.
//!
//! The crate turns aliases and typed entity memberships into an immutable,
//! deterministic snapshot. Queries execute set algebra over adaptive postings;
//! graph traversal remains the responsibility of `weavatrix-graph`.

mod error;
mod index;
mod normalize;
mod posting;
mod snapshot;

pub use error::{IndexError, Result};
pub use index::{EntityId, EntityIndex, EntityIndexBuilder, FacetKey};
pub use posting::{PostingKind, PostingList};
pub use snapshot::{SNAPSHOT_MAGIC, SNAPSHOT_VERSION};
