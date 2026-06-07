#!/usr/bin/env node
/**
 * AKA Link Resolver + SEO QA — converts [LINK:url|text] to markdown links, validates frontmatter
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const contentDir = join(root, "generated-content");
const wireframeDir = join(root, ".cursor", "aka-wireframe");

const hubArg = process.argv.find((a) => a.startsWith("--hub="));
const allHubs = process.argv.includes("--all");
const hubFilter = hubArg ? parseInt(hubArg.split("=")[1], 10) : allHubs ? null : null;

function walkMd(dir, files = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walkMd(p, files);
    else if (f.endsWith(".md")) files.push(p);
  }
  return files;
}

function resolveLinks(content) {
  return content.replace(/\[LINK:([^\]|]+)\|([^\]]+)\]/g, "[$2]($1)");
}

function seoQA(content, filepath) {
  const issues = [];
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) issues.push("Missing frontmatter");
  else {
    if (!fmMatch[1].includes("title:")) issues.push("Missing title");
    if (!fmMatch[1].includes("metaDescription:")) issues.push("Missing metaDescription");
    if (!fmMatch[1].includes("canonical:")) issues.push("Missing canonical");
  }
  const h1Count = (content.match(/^# /gm) || []).length;
  if (h1Count !== 1) issues.push(`H1 count: ${h1Count} (expected 1)`);
  if (content.includes("[LINK:")) issues.push("Unresolved LINK placeholders");
  if (content.includes("{{")) issues.push("Unresolved {{VARIABLE}} placeholders");
  return issues;
}

const hubDirs = hubFilter
  ? [join(contentDir, `hub-${hubFilter}`)]
  : readdirSync(contentDir)
      .filter((d) => d.startsWith("hub-"))
      .map((d) => join(contentDir, d));

let totalFiles = 0;
let totalLinks = 0;
const allIssues = [];

for (const hubDir of hubDirs) {
  const files = walkMd(hubDir);
  for (const file of files) {
    let content = readFileSync(file, "utf8");
    const linkCount = (content.match(/\[LINK:/g) || []).length;
    content = resolveLinks(content);
    const issues = seoQA(content, file);
    if (issues.length) allIssues.push({ file, issues });
    writeFileSync(file, content);
    totalFiles++;
    totalLinks += linkCount;
  }
}

// Update progress
const progressPath = join(wireframeDir, "progress-tracker.json");
const progress = JSON.parse(readFileSync(progressPath, "utf8"));
for (const w of progress.writers) {
  if (!hubFilter || w.hubId === hubFilter) {
    if (w.status === "written" || w.status === "complete") {
      w.linkQA = true;
      w.status = "complete";
    }
  }
}
writeFileSync(progressPath, JSON.stringify(progress, null, 2));

console.log(`✓ Link pass: ${totalFiles} files, ${totalLinks} links resolved`);
if (allIssues.length) {
  console.log(`⚠ SEO QA issues: ${allIssues.length}`);
  allIssues.slice(0, 5).forEach((i) => console.log(`  ${i.file}: ${i.issues.join(", ")}`));
} else {
  console.log("✓ SEO QA: all files passed");
}
