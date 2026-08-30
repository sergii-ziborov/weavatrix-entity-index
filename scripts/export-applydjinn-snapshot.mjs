#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoDir = resolve(scriptDir, "..");
const applyDjinnDir = process.env.APPLYDJIN_DIR
  ? resolve(process.env.APPLYDJIN_DIR)
  : resolve(repoDir, "../applydjin");
const database = process.env.APPLYDJIN_D1_DATABASE ?? "applydjin-prod";
const pageSize = 1_000;

function query(command) {
  const output = execFileSync(
    "npx",
    ["wrangler", "d1", "execute", database, "--remote", "--json", "--command", command],
    { cwd: applyDjinnDir, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const parsed = JSON.parse(output);
  if (!Array.isArray(parsed) || parsed.some((result) => !result.success)) {
    throw new Error(`D1 query failed: ${output}`);
  }
  return parsed.map((result) => result.results ?? []);
}

const [[metadata]] = query(`
  SELECT
    MAX(id) AS maxVacancyId,
    COUNT(*) AS sourceVacancyCount,
    strftime('%Y-%m-%dT%H:%M:%fZ', 'now') AS snapshotAt
  FROM vacancies
`);
if (!metadata || !Number.isInteger(metadata.maxVacancyId)) {
  throw new Error("Could not read vacancy snapshot metadata");
}

const vacancies = new Map();
function addFacet(vacancyId, namespace, value) {
  // Scrapers keep writing while this export runs. Metadata defines the
  // immutable cut; ignore newer IDs returned by the final BETWEEN page.
  if (!Number.isInteger(vacancyId) || vacancyId > metadata.maxVacancyId || !value) return;
  let vacancy = vacancies.get(vacancyId);
  if (!vacancy) {
    vacancy = { id: vacancyId, facets: [] };
    vacancies.set(vacancyId, vacancy);
  }
  vacancy.facets.push({ namespace, value });
}

for (let start = 0; start <= metadata.maxVacancyId; start += pageSize) {
  const end = start + pageSize - 1;
  const [baseRows, locations, skills, skillAliases] = query(`
    SELECT id AS vacancyId,
           status,
           pinned,
           COALESCE(source_published_at, first_seen_at, created_at) AS ageAnchor
    FROM vacancies
    WHERE id BETWEEN ${start} AND ${end};

    SELECT vacancy_id AS vacancyId, kind AS namespace, key AS value
    FROM vacancy_location_facets
    WHERE vacancy_id BETWEEN ${start} AND ${end};

    SELECT requirement.vacancy_id AS vacancyId,
           'skill' AS namespace,
           catalog.normalized_name AS value
    FROM vacancy_skill_requirements requirement
    INNER JOIN skill_catalog catalog ON catalog.id = requirement.skill_id
    WHERE requirement.vacancy_id BETWEEN ${start} AND ${end};

    SELECT requirement.vacancy_id AS vacancyId,
           'skill' AS namespace,
           alias.normalized_alias AS value
    FROM vacancy_skill_requirements requirement
    INNER JOIN skill_aliases alias ON alias.skill_id = requirement.skill_id
    WHERE requirement.vacancy_id BETWEEN ${start} AND ${end};
  `);
  const snapshotNow = Date.parse(metadata.snapshotAt);
  const currentWindowMs = 30 * 24 * 60 * 60 * 1000;
  for (const row of baseRows) {
    addFacet(row.vacancyId, "vacancy-status", row.status);
    if (row.status !== "active") continue;
    const age = row.ageAnchor ? snapshotNow - Date.parse(`${row.ageAnchor}`.replace(" ", "T") + (/z|[+-]\d{2}:?\d{2}$/i.test(row.ageAnchor) ? "" : "Z")) : Number.POSITIVE_INFINITY;
    const current = Boolean(row.pinned) || (Number.isFinite(age) && age >= 0 && age <= currentWindowMs);
    addFacet(row.vacancyId, "market-freshness", current ? "current" : "long-running");
  }
  for (const row of locations) addFacet(row.vacancyId, `location-${row.namespace}`, row.value);
  for (const row of skills) {
    addFacet(row.vacancyId, row.namespace, row.value);
    addFacet(row.vacancyId, "skill-canonical", row.value);
  }
  for (const row of skillAliases) addFacet(row.vacancyId, row.namespace, row.value);
  process.stdout.write(`\rExported facets through vacancy ${Math.min(end, metadata.maxVacancyId)}`);
}
process.stdout.write("\n");

const output = {
  snapshotAt: metadata.snapshotAt,
  maxVacancyId: metadata.maxVacancyId,
  sourceVacancyCount: metadata.sourceVacancyCount,
  vacancies: [...vacancies.values()].sort((left, right) => left.id - right.id),
};
const dataPath = resolve(repoDir, "worker/assets/applydjinn-data.json");
const metaPath = resolve(repoDir, "worker/assets/applydjinn-meta.json");
mkdirSync(dirname(dataPath), { recursive: true });
writeFileSync(dataPath, `${JSON.stringify(output)}\n`);
writeFileSync(metaPath, `${JSON.stringify({
  snapshotAt: output.snapshotAt,
  maxVacancyId: output.maxVacancyId,
  sourceVacancyCount: output.sourceVacancyCount,
}, null, 2)}\n`);
console.log(
  `Exported ${output.vacancies.length} indexed vacancies from ${output.sourceVacancyCount} source rows`,
);
