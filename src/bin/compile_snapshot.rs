//! Builds a deterministic `.wvix` file from an `ApplyDjinn` facet export.

use std::{env, fs, path::PathBuf};

use serde::Deserialize;
use weavatrix_entity_index::{EntityId, EntityIndexBuilder, build_market_skill_graph};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SnapshotInput {
    max_vacancy_id: u32,
    vacancies: Vec<VacancyInput>,
}

#[derive(Debug, Deserialize)]
struct VacancyInput {
    id: u32,
    facets: Vec<FacetInput>,
}

#[derive(Debug, Deserialize)]
struct FacetInput {
    namespace: String,
    value: String,
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut args = env::args_os().skip(1);
    let input_path = PathBuf::from(args.next().ok_or("missing input JSON path")?);
    let output_path = PathBuf::from(args.next().ok_or("missing output .wvix path")?);
    if args.next().is_some() {
        return Err("expected: compile-snapshot INPUT.json OUTPUT.wvix".into());
    }

    let input: SnapshotInput = serde_json::from_slice(&fs::read(&input_path)?)?;
    let entity_count = input
        .max_vacancy_id
        .checked_add(1)
        .ok_or("vacancy id overflow")?;
    let mut builder = EntityIndexBuilder::new(entity_count);
    let mut membership_count = 0_u64;
    let mut market_roles = Vec::with_capacity(input.vacancies.len());
    for vacancy in input.vacancies {
        let entity = EntityId::new(vacancy.id);
        let mut canonical_skills = Vec::new();
        for facet in vacancy.facets {
            if facet.namespace == "skill-canonical" {
                canonical_skills.push(facet.value.clone());
            }
            builder.add_membership(&facet.namespace, &facet.value, entity)?;
            membership_count += 1;
        }
        market_roles.push(canonical_skills);
    }
    let index = builder.freeze()?;
    let bytes = index.to_snapshot()?;
    if let Some(parent) = output_path.parent() {
        fs::create_dir_all(parent)?;
    }
    fs::write(&output_path, &bytes)?;
    let (graph, graph_snapshot) = build_market_skill_graph(market_roles)?;
    let graph_path = output_path.with_file_name("applydjinn.wvgraph");
    fs::write(&graph_path, bincode::serialize(&graph_snapshot)?)?;
    println!(
        "compiled {} entities, {} memberships, {} facet postings into {} bytes",
        entity_count,
        membership_count,
        index.facet_count(),
        bytes.len(),
    );
    println!(
        "compiled market graph with {} nodes and {} directed edges into {}",
        graph.node_count(),
        graph.edge_count(),
        graph_path.display(),
    );
    Ok(())
}
