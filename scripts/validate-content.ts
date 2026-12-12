import { learningUnits, validateLearningUnits } from "../src/content/registry";

validateLearningUnits(learningUnits);

const taskCount = learningUnits.reduce(
  (sum, unit) => sum + unit.tasks.length,
  0,
);
console.log(
  `Content validation passed: ${learningUnits.length} unit(s), ${taskCount} task(s).`,
);

import { sourceId } from "../src/ntl/fields";
import photos from "../src/ntl/images.json";
import catalog from "../src/ntl/catalog.json";
import { modules, codes } from "../src/ntl/modules";
const ids = new Set(catalog.map((x) => x.id));
if (ids.size !== catalog.length || ids.size < 103)
  throw Error("NTL-Katalog prüfen");
for (const x of catalog) {
  if (
    !x.url.startsWith("https://ntl.at/") ||
    !x.parts.length ||
    !x.needs.includes(codes[x.box]) ||
    x.gear.length !== 2
  )
    throw Error(x.id);
}
for (const [id, m] of Object.entries(modules)) {
  if (
    !ids.has(sourceId(id)) ||
    !Object.hasOwn(photos, sourceId(id)) ||
    (m.quiz ?? m.rows).length !== m.answers.length ||
    m.answers.some((i) => !m.choices[i])
  )
    throw Error(id);
}
console.log(
  ids.size,
  "NTL entries,",
  Object.keys(modules).length,
  "laboratory modules validated.",
);
