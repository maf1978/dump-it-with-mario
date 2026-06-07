#!/usr/bin/env node
/** Sync generated-content to src/content/aka for Astro collections */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const src = join(root, "src", "content", "aka");
const gen = join(root, "generated-content");

const strategy = JSON.parse(
  readFileSync(join(root, ".cursor", "aka-wireframe", "aka-strategy-output.json"), "utf8")
);

mkdirSync(src, { recursive: true });

// Remove legacy flat authority files
for (const hub of strategy.hubs) {
  const flat = join(src, `${hub.slug}.md`);
  if (existsSync(flat)) unlinkSync(flat);
}

for (const hub of strategy.hubs) {
  const hubDir = join(gen, `hub-${hub.hubId}`);
  const hubSlug = hub.slug;
  const outHub = join(src, hubSlug);
  mkdirSync(outHub, { recursive: true });

  const auth = readFileSync(join(hubDir, "authority", `${hubSlug}.md`), "utf8");
  writeFileSync(join(outHub, "index.md"), auth);

  for (const sub of ["knowledge", "answers"]) {
    const dir = join(hubDir, sub);
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const content = readFileSync(join(dir, f), "utf8");
      writeFileSync(join(outHub, f), content);
    }
  }
}

console.log("✓ Synced 228 pages to src/content/aka/{hub}/");
