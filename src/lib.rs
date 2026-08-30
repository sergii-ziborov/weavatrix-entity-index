//! Compile-on-change entity retrieval for graph-backed applications.
//!
//! The crate turns aliases and typed entity memberships into an immutable,
//! deterministic snapshot. Queries execute set algebra over adaptive postings;
//! graph traversal remains the responsibility of `weavatrix-graph`.

mod error;
mod index;
#[cfg(feature = "graph")]
mod market_graph;
mod normalize;
mod posting;
mod snapshot;

pub use error::{IndexError, Result};
pub use index::{EntityId, EntityIndex, EntityIndexBuilder, FacetKey};
#[cfg(feature = "graph")]
pub use market_graph::{MarketGraphEdge, MarketGraphSnapshot, build_market_skill_graph};
pub use posting::{PostingKind, PostingList};
pub use snapshot::{SNAPSHOT_MAGIC, SNAPSHOT_VERSION};
