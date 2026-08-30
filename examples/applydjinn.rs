//! Minimal ApplyDjinn-style structured vacancy query.

use weavatrix_entity_index::{EntityId, EntityIndexBuilder};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut builder = EntityIndexBuilder::new(4);
    for vacancy in [0, 1, 3].map(EntityId::new) {
        builder.add_membership("status", "active", vacancy)?;
    }
    builder
        .add_membership("technology", "Rust", EntityId::new(0))?
        .add_membership("technology", "Rust", EntityId::new(1))?
        .add_membership("technology", "PostgreSQL", EntityId::new(1))?
        .add_membership("city", "Tel Aviv", EntityId::new(1))?
        .add_membership("work-format", "Hybrid", EntityId::new(1))?;

    let index = builder.freeze()?;
    let candidates = index.query([
        ("status", "active"),
        ("technology", "Rust"),
        ("technology", "PostgreSQL"),
        ("city", "Tel Aviv"),
        ("work-format", "Hybrid"),
    ]);
    println!("hydrate only these D1 vacancy ids: {:?}", candidates.ids());
    Ok(())
}
