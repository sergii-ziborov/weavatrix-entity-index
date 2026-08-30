use std::collections::BTreeMap;

use serde::{Deserialize, Serialize};

use crate::{
    error::{IndexError, Result},
    index::FacetKey,
    posting::PostingList,
};

/// Four-byte file signature for entity-index snapshots.
pub const SNAPSHOT_MAGIC: [u8; 4] = *b"WVIX";
/// Current binary snapshot schema version.
pub const SNAPSHOT_VERSION: u16 = 1;
const HEADER_LEN: usize = 18;

#[derive(Debug, Serialize, Deserialize)]
pub(crate) struct SnapshotPayload {
    pub entity_count: u32,
    pub dictionary: Vec<u8>,
    pub facets: BTreeMap<FacetKey, PostingList>,
}

pub(crate) fn encode_snapshot(payload: &SnapshotPayload) -> Result<Vec<u8>> {
    let payload = bincode::serialize(payload)?;
    let payload_len = u64::try_from(payload.len())
        .map_err(|_| IndexError::InvalidSnapshot("payload is too large"))?;
    let checksum = crc32fast::hash(&payload);
    let mut output = Vec::with_capacity(HEADER_LEN + payload.len());
    output.extend_from_slice(&SNAPSHOT_MAGIC);
    output.extend_from_slice(&SNAPSHOT_VERSION.to_le_bytes());
    output.extend_from_slice(&payload_len.to_le_bytes());
    output.extend_from_slice(&checksum.to_le_bytes());
    output.extend_from_slice(&payload);
    Ok(output)
}

pub(crate) fn decode_snapshot(bytes: &[u8]) -> Result<SnapshotPayload> {
    if bytes.len() < HEADER_LEN || bytes[..4] != SNAPSHOT_MAGIC {
        return Err(IndexError::InvalidSnapshot("bad magic or truncated header"));
    }
    let version = u16::from_le_bytes([bytes[4], bytes[5]]);
    if version != SNAPSHOT_VERSION {
        return Err(IndexError::UnsupportedVersion(version));
    }
    let payload_len = u64::from_le_bytes(
        bytes[6..14]
            .try_into()
            .map_err(|_| IndexError::InvalidSnapshot("bad payload length"))?,
    );
    let expected_len = usize::try_from(payload_len)
        .map_err(|_| IndexError::InvalidSnapshot("payload length overflows this platform"))?;
    if bytes.len() != HEADER_LEN + expected_len {
        return Err(IndexError::InvalidSnapshot("payload length mismatch"));
    }
    let checksum = u32::from_le_bytes(
        bytes[14..18]
            .try_into()
            .map_err(|_| IndexError::InvalidSnapshot("bad checksum"))?,
    );
    let payload = &bytes[HEADER_LEN..];
    if crc32fast::hash(payload) != checksum {
        return Err(IndexError::ChecksumMismatch);
    }
    Ok(bincode::deserialize(payload)?)
}
