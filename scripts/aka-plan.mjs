#!/usr/bin/env node
/**
 * AKA Planner — generates aka-strategy-output.json, progress-tracker.json, roadmap
 */
import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { hubs } from "./aka-hub-definitions.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const wireframeDir = join(root, ".cursor", "aka-wireframe");
const contentDir = join(root, "generated-content");

mkdirSync(wireframeDir, { recursive: true });
mkdirSync(contentDir, { recursive: true });

const config = JSON.parse(
  readFileSync(join(wireframeDir, "business-config.json"), "utf8")
);

function buildHub(hub) {
  const baseUrl = `/${hub.slug}`;
  return {
    hubId: hub.hubId,
    hubName: hub.hubName,
    slug: hub.slug,
    url: `${baseUrl}/`,
    primaryKeyword: hub.primaryKeyword,
    searchVolume: hub.searchVolume,
    description: hub.description,
    wordCount: 4000,
    pageType: "authority",
    authorityPage: {
      pageId: `auth-${hub.hubId}`,
      title: `${hub.hubName} | ${config.businessName}`,
      slug: hub.slug,
      url: `${baseUrl}/`,
      keyword: hub.primaryKeyword,
      wordCount: 4000,
      pageType: "authority",
    },
    knowledgePages: hub.knowledgePages.map((kp, i) => ({
      pageId: `k${hub.hubId}-${i + 1}`,
      title: kp.title,
      slug: kp.slug,
      url: `${baseUrl}/${kp.slug}/`,
      keyword: kp.keyword,
      wordCount: 2000,
      pageType: "knowledge",
      description: `Deep-dive: ${kp.title} in Miami-Dade County`,
    })),
    answerPages: hub.answerPages.map((ap, i) => ({
      pageId: `a${hub.hubId}-${i + 1}`,
      question: ap.question,
      title: ap.question,
      slug: ap.slug,
      url: `${baseUrl}/${ap.slug}/`,
      keyword: ap.keyword,
      wordCount: 1000,
      pageType: "answer",
      questionType: ap.questionType,
    })),
    internalLinks: {
      authorityToKnowledge: hub.knowledgePages.map((kp) => kp.slug),
      authorityToAnswers: hub.answerPages.map((ap) => ap.slug),
      crossHubLinks:
        hub.hubId === 1
          ? ["furniture-removal", "estate-cleanouts", "construction-debris-removal"]
          : ["junk-removal-miami-dade"],
    },
  };
}

const builtHubs = hubs.map(buildHub);
const totalKnowledge = builtHubs.reduce((s, h) => s + h.knowledgePages.length, 0);
const totalAnswers = builtHubs.reduce((s, h) => s + h.answerPages.length, 0);

const strategy = {
  generatedAt: new Date().toISOString(),
  business: {
    name: config.businessName,
    industry: config.industry,
    location: config.location,
    siteUrl: config.siteUrl,
  },
  summary: {
    totalAKAPages: builtHubs.length + totalKnowledge + totalAnswers,
    authorityHubs: builtHubs.length,
    knowledgePages: totalKnowledge,
    answerPages: totalAnswers,
    locationPages: 6,
    corePages: 4,
    grandTotal: builtHubs.length + totalKnowledge + totalAnswers + 10,
  },
  hubs: builtHubs,
  urlStructure: {
    pattern: "domain.com/[hub-slug]/[page-slug]/",
    authorityPattern: "domain.com/[hub-slug]/",
    locationPattern: "domain.com/service-area/[city-slug]/",
    totalUrls: builtHubs.length + totalKnowledge + totalAnswers,
    hierarchy: "Authority → Knowledge/Answer (parent-child)",
  },
  keywordStrategy: {
    headKeywords: builtHubs.map((h) => ({
      keyword: h.primaryKeyword,
      volume: h.searchVolume,
      hub: h.slug,
    })),
    midTailCount: totalKnowledge,
    longTailCount: totalAnswers,
  },
  implementationPriority: [
    { hub: 1, slug: "junk-removal-miami-dade", reason: "Highest search volume (1,300/mo)", order: 1 },
    { hub: 2, slug: "furniture-removal", reason: "Secondary volume + service alignment", order: 2 },
    { hub: 6, slug: "estate-cleanouts", reason: "High ticket, weak competitor depth", order: 3 },
    { hub: 4, slug: "construction-debris-removal", reason: "Contractor + trailer rental overlap", order: 4 },
    { hub: 5, slug: "yard-waste-removal", reason: "Seasonal hurricane demand", order: 5 },
    { hub: 3, slug: "appliance-removal", reason: "Supporting service hub", order: 6 },
  ],
  linkingMatrix: {
    authorityToChildren: "Each authority links to all 13 knowledge + 24 answer pages in hub",
    knowledgeToAuthority: "Each knowledge page links to parent authority + 2 sibling knowledge",
    answerToAuthority: "Each answer links to parent authority + 2 relevant knowledge pages",
    locationToHubs: "Each city page links to Hub 1 + matching service authority",
    homeToHubs: "Home links to Hub 1 authority + top 3 answers (cost, same-day, what we take)",
  },
};

writeFileSync(
  join(wireframeDir, "aka-strategy-output.json"),
  JSON.stringify(strategy, null, 2)
);

const progress = {
  phase: "plan-complete",
  scout: { status: "complete", completedAt: new Date().toISOString() },
  planner: { status: "complete", completedAt: new Date().toISOString() },
  writers: builtHubs.map((h) => ({
    hubId: h.hubId,
    slug: h.slug,
    status: "pending",
    authority: false,
    knowledge: 0,
    answers: 0,
    linkQA: false,
  })),
  astroIntegration: { status: "pending" },
  coreLocationCopy: { status: "pending" },
};

writeFileSync(join(wireframeDir, "progress-tracker.json"), JSON.stringify(progress, null, 2));

const roadmap = `# AKA Wireframe Roadmap — ${config.businessName}

Generated: ${new Date().toISOString().split("T")[0]}

## Executive Summary

| Metric | Count |
|--------|-------|
| Authority Hubs | ${strategy.summary.authorityHubs} |
| Knowledge Pages | ${strategy.summary.knowledgePages} |
| Answer Pages | ${strategy.summary.answerPages} |
| AKA Subtotal | ${strategy.summary.totalAKAPages} |
| Location + Core | 10 |
| **Grand Total** | **${strategy.summary.grandTotal}** |

**URL pattern:** \`/{hub-slug}/\` (authority) and \`/{hub-slug}/{page-slug}/\` (knowledge + answer)

---

## Hub Breakdown

${builtHubs
  .map(
    (h) => `### Hub ${h.hubId}: ${h.hubName}
- **Slug:** \`${h.slug}\`
- **Primary keyword:** ${h.primaryKeyword} (${h.searchVolume}/mo)
- **Authority:** [${h.url}](${h.url})
- **Knowledge:** ${h.knowledgePages.length} pages
- **Answers:** ${h.answerPages.length} pages
- **Total:** ${1 + h.knowledgePages.length + h.answerPages.length} pages

**Knowledge URLs:**
${h.knowledgePages.map((kp) => `- [${kp.title}](${kp.url})`).join("\n")}

**Answer URLs (sample):**
${h.answerPages
  .slice(0, 5)
  .map((ap) => `- [${ap.question}](${ap.url})`)
  .join("\n")}
- *…and ${h.answerPages.length - 5} more*
`
  )
  .join("\n")}

---

## Implementation Priority

${strategy.implementationPriority.map((p) => `${p.order}. **Hub ${p.hub}** (\`${p.slug}\`) — ${p.reason}`).join("\n")}

---

## Location Layer (existing)

| City | URL |
|------|-----|
${config.serviceCities.map((c) => `| ${c.city} | /service-area/${c.slug}/ |`).join("\n")}

Each city links to Hub 1 + relevant service authority pages.

---

## Success Metrics

- Indexation of 228 AKA pages within 90 days
- Map pack + organic visibility for head terms in Hialeah/Miami Gardens
- Featured snippets on cost and "what we take" answer pages
- Internal link density: 300+ links per hub after QA pass
`;

writeFileSync(join(contentDir, "aka-wireframe-roadmap.md"), roadmap);

console.log(`✓ Strategy: ${strategy.summary.totalAKAPages} AKA pages across ${builtHubs.length} hubs`);
console.log(`✓ Written: aka-strategy-output.json, progress-tracker.json, aka-wireframe-roadmap.md`);
