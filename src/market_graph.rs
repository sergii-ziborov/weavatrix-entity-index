use std::collections::{BTreeMap, BTreeSet};

use serde::{Deserialize, Serialize};
use weavatrix_graph::{
    Confidence, Edge, EdgeKind, EvidenceKind, Graph, GraphBuilder, Node, NodeId, NodeKind,
    Provenance,
};

/// Compact graph payload embedded in the edge worker.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarketGraphSnapshot {
    /// Canonically ordered technology labels.
    pub labels: Vec<String>,
    /// Active vacancy count for each technology node.
    pub active_role_counts: Vec<u32>,
    /// Canonically ordered directed co-occurrence edges.
    pub edges: Vec<MarketGraphEdge>,
}

/// One compact weighted graph edge.
#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
pub struct MarketGraphEdge {
    /// Compact source node index.
    pub source: u32,
    /// Compact target node index.
    pub target: u32,
    /// Vacancies containing both endpoint technologies.
    pub active_role_count: u32,
}

/// Builds the canonical `ApplyDjinn` technology co-occurrence graph.
///
/// Each vacancy contributes once to a technology and once to an unordered
/// pair. The resulting graph uses Weavatrix's validated CSR topology; two
/// directed edges represent one observed undirected co-occurrence.
///
/// # Errors
///
/// Returns a graph validation error for invalid nodes, provenance, or edges.
pub fn build_market_skill_graph<I>(
    roles: I,
) -> weavatrix_graph::Result<(Graph, MarketGraphSnapshot)>
where
    I: IntoIterator<Item = Vec<String>>,
{
    let mut node_counts = BTreeMap::<String, u32>::new();
    let mut pair_counts = BTreeMap::<(String, String), u32>::new();
    for role in roles {
        let skills = role
            .into_iter()
            .filter(|skill| !skill.is_empty())
            .collect::<BTreeSet<_>>();
        for skill in &skills {
            *node_counts.entry(skill.clone()).or_default() += 1;
        }
        let skills = skills.into_iter().collect::<Vec<_>>();
        for left in 0..skills.len() {
            for right in left + 1..skills.len() {
                *pair_counts
                    .entry((skills[left].clone(), skills[right].clone()))
                    .or_default() += 1;
            }
        }
    }

    let mut builder = GraphBuilder::with_capacity(node_counts.len(), pair_counts.len() * 2);
    for (skill, count) in &node_counts {
        builder.add_node(
            Node::new(node_id(skill), skill, NodeKind::Custom("technology".into()))?
                .with_attribute("activeRoleCount", *count),
        )?;
    }
    for ((left, right), count) in pair_counts.into_iter().filter(|(_, count)| *count >= 2) {
        let provenance = Provenance::new(
            "applydjin-vacancy-skill-evidence",
            EvidenceKind::Extracted,
            if count >= 10 {
                Confidence::High
            } else {
                Confidence::Medium
            },
        )?
        .with_detail(format!(
            "{count} active vacancies contain both technologies"
        ));
        for (source, target) in [(&left, &right), (&right, &left)] {
            builder.add_edge(
                Edge::new(
                    NodeId::new(node_id(source))?,
                    NodeId::new(node_id(target))?,
                    EdgeKind::Custom("co_occurs".into()),
                    provenance.clone(),
                )
                .with_attribute("activeRoleCount", count),
            )?;
        }
    }
    let graph = builder.build()?;
    let positions = graph
        .nodes()
        .iter()
        .enumerate()
        .map(|(index, node)| (node.id.as_str(), u32::try_from(index).unwrap_or(u32::MAX)))
        .collect::<BTreeMap<_, _>>();
    let snapshot = MarketGraphSnapshot {
        labels: graph
            .nodes()
            .iter()
            .map(|node| node.label.clone())
            .collect(),
        active_role_counts: graph
            .nodes()
            .iter()
            .map(|node| match node.attributes.get("activeRoleCount") {
                Some(weavatrix_graph::AttributeValue::Unsigned(count)) => {
                    u32::try_from(*count).unwrap_or(u32::MAX)
                }
                _ => 0,
            })
            .collect(),
        edges: graph
            .edges()
            .iter()
            .map(|edge| MarketGraphEdge {
                source: positions[edge.source.as_str()],
                target: positions[edge.target.as_str()],
                active_role_count: match edge.attributes.get("activeRoleCount") {
                    Some(weavatrix_graph::AttributeValue::Unsigned(count)) => {
                        u32::try_from(*count).unwrap_or(u32::MAX)
                    }
                    _ => 0,
                },
            })
            .collect(),
    };
    Ok((graph, snapshot))
}

fn node_id(skill: &str) -> String {
    format!("technology:{skill}")
}

#[cfg(test)]
mod tests {
    use super::build_market_skill_graph;

    #[test]
    fn compiles_distinct_weighted_cooccurrence_edges() {
        let (graph, snapshot) = build_market_skill_graph([
            vec!["rust".into(), "wasm".into(), "rust".into()],
            vec!["rust".into(), "wasm".into()],
            vec!["rust".into(), "d1".into()],
        ])
        .expect("market graph should compile");

        assert_eq!(graph.node_count(), 3);
        assert_eq!(graph.edge_count(), 2);
        assert_eq!(snapshot.labels, ["d1", "rust", "wasm"]);
        assert_eq!(snapshot.active_role_counts, [1, 3, 2]);
        assert_eq!(snapshot.edges.len(), 2);
        assert!(
            snapshot
                .edges
                .iter()
                .all(|edge| edge.active_role_count == 2)
        );
    }
}
