/** Installed docs validation. Only designated table cells declare recipes.
 * Internal capability/part references are checked separately by motion-targets.mjs;
 * neither those target forms nor their migration marker can populate public MDX.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { motionMetadataProblems } from "./motion-coverage.mjs";
import { MOTION_FORMS, motionForms, motionRecipes } from "./motion-manifest.mjs";

export function visibleLines(markdown) {
  let fence = null;
  return markdown
    .replace(/<!--[\s\S]*?-->/g, (comment) => comment.replace(/[^\n]/g, ""))
    .split(/\r?\n/)
    .map((line) => {
      const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/);
      if (marker) {
        if (!fence) fence = marker[1];
        else if (marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
        return "";
      }
      return fence ? "" : line;
    });
}

function tableRecipes(markdown, heading, catalogue, label, guide = false) {
  const problems = [];
  const lines = visibleLines(markdown);
  const starts = lines.flatMap((line, index) => (line.trim() === `## ${heading}` ? [index] : []));
  if (starts.length !== 1)
    return { recipes: [], problems: [`${label}: expected one ## ${heading} section, found ${starts.length}`] };
  const start = starts[0] + 1;
  const end = lines.findIndex((line, index) => index >= start && /^#{1,2}\s/.test(line));
  const section = lines.slice(start, end < 0 ? undefined : end);
  const cells = (line) =>
    line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split(/(?<!\\)\|/)
      .map((cell) => cell.trim());
  const recipes = [];
  const forms = [];
  let tables = 0;
  for (let i = 0; i < section.length - 1; i++) {
    if (!section[i].trim().startsWith("|") || !/^\s*\|[\s:|-]+\|\s*$/.test(section[i + 1])) continue;
    const headers = cells(section[i]);
    const column = headers.findIndex((cell) =>
      (guide ? ["Recipe"] : ["Token", "Recipe", "Recipe / cause", "Recipe / tokens", "Recipe / form"]).includes(cell),
    );
    const staticTable = !guide && ["Mode|Authored motion", "Mode|Animated properties"].includes(headers.join("|"));
    if (column < 0 && !staticTable) continue;
    tables++;
    i += 2;
    let rows = 0;
    for (; i < section.length && section[i].trim().startsWith("|"); i++) {
      rows++;
      const row = cells(section[i]);
      if (row.length !== headers.length) problems.push(`${label}: malformed ${heading} table row: ${section[i]}`);
      const cell = row[column < 0 ? 1 : column] ?? "";
      const codes = [...cell.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
      const found = codes
        .map((code) => code.split("/")[0])
        .filter(
          (code) => !/^(duration|ease|spring|scale|rotation|stagger)\./.test(code) && /^[a-z][a-z.]*$/.test(code),
        );
      if (!guide)
        for (const code of codes) {
          const [recipe, form, extra] = code.split("/");
          if (!found.includes(recipe)) continue;
          if (!form || extra || !MOTION_FORMS.includes(form))
            problems.push(`${label}: Motion contract requires exact recipe/form: ${code}`);
          else forms.push(`${recipe}/${form}`);
        }
      if (guide && found.length !== 1) problems.push(`${label}: catalogue row must name exactly one recipe: ${cell}`);
      for (const recipe of found) {
        if (!catalogue.includes(recipe)) problems.push(`${label}: unknown recipe "${recipe}" in ${heading} table`);
      }
      problems.push(...duplicates(found, `${label}: ${heading} table cell`));
      recipes.push(...found);
    }
    if (!rows) problems.push(`${label}: empty ${heading} table`);
    i--;
  }
  if (tables !== 1) problems.push(`${label}: expected one ${heading} recipe table, found ${tables}`);
  if (guide) problems.push(...duplicates(recipes, label));
  return { recipes: [...new Set(recipes)], forms: [...new Set(forms)], problems };
}

function duplicates(values, label) {
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))].map(
    (value) => `${label}: duplicate recipe "${value}"`,
  );
}

function compare(actual, expected, label, catalogue) {
  const problems = duplicates(actual, label);
  for (const recipe of actual) {
    if (!catalogue.includes(recipe)) problems.push(`${label}: unknown recipe "${recipe}"`);
    if (!expected.includes(recipe)) problems.push(`${label}: extra recipe "${recipe}"`);
  }
  for (const recipe of expected) if (!actual.includes(recipe)) problems.push(`${label}: missing recipe "${recipe}"`);
  return problems;
}

/** A recipe may carry more than one installed form — one entry per form, as Tabs'
 * directional content and Calendar's month grid already do. The declaration itself
 * is therefore keyed by recipe/form: the same recipe in two distinct forms is a real
 * composition, while the same recipe/form twice (including a bare name beside its own
 * one-shot form) is still a duplicate. */
function duplicateDeclarations(entries, label) {
  const forms = motionForms(entries ?? []);
  return [...new Set(forms.filter((form, index) => forms.indexOf(form) !== index))].map(
    (form) => `${label}: duplicate recipe "${form.split("/")[0]}"`,
  );
}

function compareDeclarations(actual, expected, label, catalogue) {
  const problems = duplicateDeclarations(actual, label);
  const actualForms = motionForms(actual ?? []);
  const expectedForms = motionForms(expected ?? []);
  for (const recipe of new Set(actualForms.map((form) => form.split("/")[0]))) {
    if (!catalogue.includes(recipe)) problems.push(`${label}: unknown recipe "${recipe}"`);
    if (!expectedForms.some((form) => form.split("/")[0] === recipe))
      problems.push(`${label}: extra recipe "${recipe}"`);
  }
  for (const recipe of new Set(expectedForms.map((form) => form.split("/")[0])))
    if (!actualForms.some((form) => form.split("/")[0] === recipe))
      problems.push(`${label}: missing recipe "${recipe}"`);
  return problems;
}

/** Called by registry:check and exercised with isolated mutated fixtures in tests. */
export async function checkMotionDocs(root, registry, catalogue) {
  const problems = [];
  for (const item of registry.items) {
    if (!["registry:ui", "registry:block"].includes(item.type)) continue;
    const label = `content/components/${item.name}.mdx`;
    let doc;
    try {
      doc = matter(await readFile(path.join(root, label), "utf8"));
    } catch {
      problems.push(`${label}: missing or invalid document`);
      continue;
    }
    const declared = motionRecipes(item.meta?.motion);
    problems.push(...motionMetadataProblems(item, doc.data).map((problem) => `${label}: ${problem}`));
    const profileDescription = `Authored intensity is **${item.meta?.intensity}**: ${item.meta?.motionProfile?.reason}`;
    if (!visibleLines(doc.content).join(" ").replace(/\s+/g, " ").includes(profileDescription.replace(/\s+/g, " ")))
      problems.push(`${label}: visible authored intensity/profile explanation differs from installed metadata`);
    problems.push(...compareDeclarations(item.meta?.motion, item.meta?.motion, `${item.name}: meta.motion`, catalogue));
    if (
      !Array.isArray(doc.data.motion) ||
      !doc.data.motion.every(
        (entry) =>
          typeof entry === "string" ||
          (entry &&
            typeof entry.recipe === "string" &&
            typeof entry.form === "string" &&
            Object.keys(entry).every((key) => ["recipe", "form"].includes(key))),
      )
    ) {
      problems.push(`${label}: frontmatter motion must be an array of recipe names or recipe/form objects`);
    } else {
      problems.push(
        ...compareDeclarations(doc.data.motion, item.meta?.motion, `${label}: frontmatter motion`, catalogue),
      );
      const actual = motionForms(doc.data.motion).sort();
      if (JSON.stringify(actual) !== JSON.stringify(motionForms(item.meta?.motion).sort()))
        problems.push(`${label}: frontmatter motion forms differ from meta.motion`);
    }
    const table = tableRecipes(doc.content, "Motion contract", catalogue, label);
    problems.push(...table.problems, ...compare(table.recipes, declared, `${label}: Motion contract table`, catalogue));
    if (JSON.stringify((table.forms ?? []).sort()) !== JSON.stringify(motionForms(item.meta?.motion).sort()))
      problems.push(`${label}: Motion contract forms differ from meta.motion`);
  }
  const label = "content/docs/motion.mdx";
  try {
    const table = tableRecipes(await readFile(path.join(root, label), "utf8"), "Recipes", catalogue, label, true);
    problems.push(...table.problems, ...compare(table.recipes, catalogue, `${label}: Recipes table`, catalogue));
  } catch {
    problems.push(`${label}: missing or invalid document`);
  }
  return problems;
}
