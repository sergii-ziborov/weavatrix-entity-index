//! End-to-end contract tests for the compiled entity index.

use weavatrix_entity_index::{
    EntityId, EntityIndex, EntityIndexBuilder, IndexError, PostingKind, PostingList,
};

fn fixture() -> EntityIndex {
    let mut builder = EntityIndexBuilder::new(6);
    builder
        .add_alias("Rust", EntityId::new(0))
        .unwrap()
        .add_alias("rust-lang", EntityId::new(0))
        .unwrap()
        .add_alias("PostgreSQL", EntityId::new(1))
        .unwrap()
        .add_membership("technology", "Rust", EntityId::new(1))
        .unwrap()
        .add_membership("technology", "Rust", EntityId::new(2))
        .unwrap()
        .add_membership("technology", "PostgreSQL", EntityId::new(2))
        .unwrap()
        .add_membership("technology", "PostgreSQL", EntityId::new(3))
        .unwrap()
        .add_membership("city", "Tel Aviv", EntityId::new(2))
        .unwrap()
        .add_membership("city", "Tel Aviv", EntityId::new(4))
        .unwrap()
        .add_membership("work-format", "Hybrid", EntityId::new(2))
        .unwrap();
    builder.freeze().unwrap()
}

#[test]
fn resolves_exact_and_prefix_aliases() {
    let index = fixture();
    assert_eq!(index.resolve("  RUST-LANG "), Some(EntityId::new(0)));
    assert_eq!(
        index.aliases_with_prefix("rust", 10),
        vec![
            ("rust".to_owned(), EntityId::new(0)),
            ("rust-lang".to_owned(), EntityId::new(0)),
        ],
    );
}

#[test]
fn intersects_rarest_constraint_first_and_returns_sorted_ids() {
    let index = fixture();
    let result = index.query([
        ("technology", "Rust"),
        ("technology", "PostgreSQL"),
        ("city", "Tel Aviv"),
        ("work-format", "Hybrid"),
    ]);
    assert_eq!(result.ids(), vec![EntityId::new(2)]);
    assert!(index.query([("technology", "missing")]).is_empty());
}

#[test]
fn selects_sparse_roaring_and_dense_encodings() {
    let sparse = PostingList::from_ids((0..20).map(EntityId::new), 10_000);
    let roaring = PostingList::from_ids((0..1_000).map(EntityId::new), 10_000);
    let dense = PostingList::from_ids((0..8_000).map(EntityId::new), 10_000);
    assert_eq!(sparse.kind(), PostingKind::Sparse);
    assert_eq!(roaring.kind(), PostingKind::Roaring);
    assert_eq!(dense.kind(), PostingKind::Dense);
}

#[test]
fn unions_values_inside_groups_before_intersection() {
    let index = fixture();
    let result = index.query_groups([("technology", ["Rust", "PostgreSQL"].as_slice())]);
    assert_eq!(
        result.ids(),
        vec![EntityId::new(1), EntityId::new(2), EntityId::new(3)]
    );

    let narrowed = index.query_groups([
        ("technology", ["Rust", "PostgreSQL"].as_slice()),
        ("city", ["Tel Aviv"].as_slice()),
    ]);
    assert_eq!(narrowed.ids(), vec![EntityId::new(2)]);

    let missing = index.query_groups([
        ("technology", ["Rust"].as_slice()),
        ("city", ["Haifa"].as_slice()),
    ]);
    assert!(missing.is_empty());
}

#[test]
fn snapshots_are_deterministic_and_checksummed() {
    let snapshot = fixture().to_snapshot().unwrap();
    assert_eq!(snapshot, fixture().to_snapshot().unwrap());
    let restored = EntityIndex::from_snapshot(&snapshot).unwrap();
    assert_eq!(restored.resolve("postgresql"), Some(EntityId::new(1)));
    assert_eq!(restored.query([("city", "Tel Aviv")]).len(), 2);

    let mut corrupted = snapshot;
    let last = corrupted.len() - 1;
    corrupted[last] ^= 0xff;
    assert!(matches!(
        EntityIndex::from_snapshot(&corrupted),
        Err(IndexError::ChecksumMismatch)
    ));
}

#[test]
fn rejects_out_of_range_entities() {
    let mut builder = EntityIndexBuilder::new(2);
    assert!(matches!(
        builder.add_alias("invalid", EntityId::new(2)),
        Err(IndexError::EntityOutOfRange { .. })
    ));
}
