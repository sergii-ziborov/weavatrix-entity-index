use std::cell::OnceCell;

use serde::{Deserialize, Serialize};
use weavatrix_entity_index::{EntityId, EntityIndex};
use worker::{Context, Env, Error, Method, Request, Response, event};

const SNAPSHOT: &[u8] = include_bytes!("../assets/applydjinn.wvix");
const SNAPSHOT_META: &str = include_str!("../assets/applydjinn-meta.json");

thread_local! {
    static INDEX: OnceCell<EntityIndex> = const { OnceCell::new() };
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct QueryRequest {
    groups: Vec<QueryGroup>,
}

#[derive(Debug, Deserialize)]
struct QueryGroup {
    namespace: String,
    values: Vec<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SnapshotMeta {
    snapshot_at: String,
    max_vacancy_id: u32,
    source_vacancy_count: u32,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct QueryResponse {
    ids: Vec<u32>,
    total: usize,
    max_vacancy_id: u32,
    snapshot_at: String,
    source_vacancy_count: u32,
    elapsed_micros: f64,
    engine: &'static str,
}

fn query_index(request: &QueryRequest) -> worker::Result<(Vec<u32>, f64)> {
    let started = js_sys::Date::now();
    let ids = INDEX.with(|cell| {
        let index = cell.get_or_init(|| {
            EntityIndex::from_snapshot(SNAPSHOT)
                .expect("the embedded .wvix snapshot must be validated at build time")
        });
        Ok::<_, Error>(
            index
                .query_groups(request.groups.iter().map(|group| {
                    (
                        group.namespace.as_str(),
                        group.values.iter().map(String::as_str),
                    )
                }))
                .ids()
                .into_iter()
                .map(EntityId::get)
                .collect(),
        )
    })?;
    let elapsed_micros = ((js_sys::Date::now() - started) * 1_000.0).round();
    Ok((ids, elapsed_micros))
}

#[event(fetch)]
async fn main(mut req: Request, _env: Env, _ctx: Context) -> worker::Result<Response> {
    if req.method() != Method::Post || req.path() != "/query" {
        return Response::error("Not found", 404);
    }
    let request: QueryRequest = req.json().await?;
    if request.groups.is_empty()
        || request.groups.len() > 32
        || request.groups.iter().any(|group| {
            group.namespace.len() > 64
                || group.values.is_empty()
                || group.values.len() > 64
                || group.values.iter().any(|value| value.len() > 255)
        })
    {
        return Response::error("Invalid query groups", 400);
    }
    let meta: SnapshotMeta =
        serde_json::from_str(SNAPSHOT_META).map_err(|error| Error::RustError(error.to_string()))?;
    let (ids, elapsed_micros) = query_index(&request)?;
    let total = ids.len();
    Response::from_json(&QueryResponse {
        ids,
        total,
        max_vacancy_id: meta.max_vacancy_id,
        snapshot_at: meta.snapshot_at,
        source_vacancy_count: meta.source_vacancy_count,
        elapsed_micros,
        engine: "weavatrix-rust-wasm",
    })
}
