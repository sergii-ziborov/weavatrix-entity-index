use thiserror::Error;

/// Errors returned while building, loading, or querying an entity index.
#[derive(Debug, Error)]
pub enum IndexError {
    /// An entity identifier falls outside the declared entity universe.
    #[error("entity id {entity_id} is outside the declared universe of {entity_count} entities")]
    EntityOutOfRange {
        /// Rejected entity identifier.
        entity_id: u32,
        /// Declared number of entities.
        entity_count: u32,
    },
    /// The snapshot header or payload is invalid.
    #[error("invalid snapshot: {0}")]
    InvalidSnapshot(&'static str),
    /// The snapshot checksum does not match its payload.
    #[error("snapshot checksum mismatch")]
    ChecksumMismatch,
    /// The snapshot uses a schema version this crate cannot load.
    #[error("unsupported snapshot version {0}")]
    UnsupportedVersion(u16),
    /// FST dictionary construction or loading failed.
    #[error("dictionary error: {0}")]
    Dictionary(#[from] fst::Error),
    /// Binary serialization failed.
    #[error("snapshot codec error: {0}")]
    Codec(#[from] Box<bincode::ErrorKind>),
}

/// Convenience result type for entity-index operations.
pub type Result<T> = std::result::Result<T, IndexError>;
