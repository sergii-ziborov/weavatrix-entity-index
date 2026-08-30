//! Builds a deterministic `.wvix` file from an `ApplyDjinn` facet export.

use std::{env, fs, path::PathBuf};

use serde::Deserialize;
use weavatrix_entity_index::{EntityId, EntityIndexBuilder};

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
    for vacancy in input.vacancies {
        let entity = EntityId::new(vacancy.id);
        for facet in vacancy.facets {
            builder.add_membership(&facet.namespace, &facet.value, entity)?;
            membership_count += 1;
        }
    }
    let index = builder.freeze()?;
    let bytes = index.to_snapshot()?;
    if let Some(parent) = output_path.parent() {
        fs::create_dir_all(parent)?;
    }
    fs::write(&output_path, &bytes)?;
    println!(
        "compiled {} entities, {} memberships, {} facet postings into {} bytes",
        entity_count,
        membership_count,
        index.facet_count(),
        bytes.len(),
    );
    Ok(())
}
