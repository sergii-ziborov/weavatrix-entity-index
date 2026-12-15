# weavatrix-entity-index

<img src="https://weavatrix.com/assets/weavatrix-mark.png" alt="Weavatrix" width="64" height="64">

A compile-on-change typed entity index for Node, Bun, browser, and edge workloads.
It is the retrieval layer between a transactional source of truth and graph/vector
ranking: aliases resolve to numeric entities, facets compile to adaptive postings,
and structured queries become set intersections instead of database scans.

This repository is intentionally not a graph database. `weavatrix-graph` owns
topology, evidence, and algorithms; this crate owns fast candidate generation.

## First vertical slice

- compact `u32` entity identifiers;
- deterministic FST alias dictionary with exact and prefix resolution;
- typed facets such as `technology:rust`, `city:tel aviv`, and `status:active`;
- adaptive sparse, Roaring, and dense postings;
- rarest-first intersection planning;
- immutable `.wvix` snapshots with a versioned header and CRC32 checksum;
- optional `weavatrix-graph` dependency boundary (`graph` feature);
- a compact Rust `weavatrix-graph` CSR technology topology with weighted
  co-occurrence traversal at the Worker's private `/related` endpoint.

```rust
use weavatrix_entity_index::{EntityId, EntityIndexBuilder};

let mut builder = EntityIndexBuilder::new(100_000);
builder
    .add_membership("status", "active", EntityId::new(12))?
    .add_membership("technology", "Rust", EntityId::new(12))?
    .add_membership("city", "Tel Aviv", EntityId::new(12))?;

let index = builder.freeze()?;
let candidates = index.query([
    ("status", "active"),
    ("technology", "Rust"),
    ("city", "Tel Aviv"),
]);
# Ok::<(), weavatrix_entity_index::IndexError>(())
```

The caller hydrates only `candidates.ids()` from D1/PostgreSQL and applies
user-match and business ranking afterwards. Status and market freshness are
compiled facets, while mutable rows after the snapshot are checked in D1.

## Architecture

```text
source of truth -> mutable compiler -> immutable .wvix base
       changes  -> small delta       -> periodic compaction

query -> FST entity resolution -> typed postings intersection
      -> optional graph/vector rerank -> hydrate top N rows
```

The initial crate deliberately ships the immutable base compiler first. Delta
segments, deterministic compaction, Node-API, and WASM bindings are the next
milestones; they will share this Rust core rather than introduce a JS engine.

## Development

```bash
cargo test --all-features
cargo clippy --all-targets --all-features -- -D warnings
cargo fmt --check
cargo run --example applydjinn
```

## ApplyDjinn edge worker

The `worker` crate is a private Cloudflare service-binding target. It embeds
compiled production snapshots. `/query` returns candidate vacancy IDs through
postings algebra; `/related` traverses the real Rust `weavatrix-graph`
technology topology. `ApplyDjinn` still hydrates current vacancy rows from D1.

```bash
node scripts/export-applydjinn-snapshot.mjs
cargo run --bin compile_snapshot -- \
  worker/assets/applydjinn-data.json worker/assets/applydjinn.wvix
cd worker && worker-build --release
```

Licensed under Apache-2.0.
