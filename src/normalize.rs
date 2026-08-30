/// Normalizes dictionary and facet strings into deterministic lookup keys.
pub(crate) fn lookup_key(value: &str) -> String {
    value
        .trim()
        .to_lowercase()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ")
}
