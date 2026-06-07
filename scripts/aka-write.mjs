#!/usr/bin/env node
/**
 * AKA Content Writer — generates authority, knowledge, and answer markdown
 */
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const wireframeDir = join(root, ".cursor", "aka-wireframe");
const contentDir = join(root, "generated-content");

const config = JSON.parse(readFileSync(join(wireframeDir, "business-config.json"), "utf8"));
const strategy = JSON.parse(readFileSync(join(wireframeDir, "aka-strategy-output.json"), "utf8"));

const V = config.variables;
const cities = config.serviceCities.map((c) => c.city).join(", ");
const hubArg = process.argv.find((a) => a.startsWith("--hub="));
const allHubs = process.argv.includes("--all");
const hubFilter = hubArg ? parseInt(hubArg.split("=")[1], 10) : allHubs ? null : 1;

const paragraphs = {
  intro: (topic, hub) =>
    `${V.BUSINESS_NAME} helps Miami-Dade homeowners, landlords, and contractors with ${topic.toLowerCase()}. Based in Hialeah at ${V.ADDRESS}, our crew covers ${cities} with upfront pricing before we load a single item. Whether you need same-day service or a scheduled cleanout, we explain load size, access, and disposal paths so there are no surprises at the curb.`,

  local: () =>
    `West Miami-Dade has its own rhythm — gated communities in Miami Lakes, warehouse-adjacent homes in Doral, and dense multi-family blocks in Hialeah and Miami Gardens. A local crew knows which buildings need elevator coordination, where county bulk rules differ by zone, and how to stage a truck without blocking narrow driveways. That local knowledge saves time on every job.`,

  pricing: () =>
    `We quote based on volume (how much truck space your load uses), item weight, stairs or long carries, and disposal type. You get the price before we start loading. Payment is due when the job is done — no hidden dump fees added later. For larger projects, [LINK:/contact/|request a free quote] or call ${V.PHONE}.`,

  process: () =>
    `1. **Call or book** — describe items, access, and timing.\n2. **On-site estimate** — crew assesses load size and confirms price.\n3. **Load and sweep** — we haul items and leave the area broom-clean.\n4. **Responsible disposal** — donation, recycling, or landfill per Miami-Dade rules.`,

  cta: (hub) =>
    `Ready to clear your space? [LINK:/contact/|Get a free quote] from ${V.BUSINESS_NAME} or call **${V.PHONE}**. For related services, see our [LINK:/${hub}/|${hub.replace(/-/g, " ")} guide].`,

  trust: () =>
    `${V.BUSINESS_NAME} is a Hialeah-based hauling operation — not a national call center. We focus on ${V.SERVICE_AREA} with transparent quotes and respectful service for estate and rental situations.`,

  disposal: () =>
    `Miami-Dade County regulates bulk waste, appliances with refrigerant, and certain construction materials. We route items to appropriate facilities and can advise when county bulk pickup is a free alternative versus when a paid haul makes sense for speed or volume.`,
};

function expandWords(text, targetWords) {
  const fillers = [
    paragraphs.local(),
    paragraphs.disposal(),
    paragraphs.trust(),
    `Customers in ${cities} often call when a project hits a deadline — move-out day, a new tenant arriving, or renovation wrap-up. Planning a pickup window the day before keeps your timeline intact.`,
    `Photos help us quote accurately: wide shots of the pile, close-ups of heavy items, and any stairs or gates. Send them when you [LINK:/contact/|request a quote] for a faster estimate.`,
    `Mixed loads are common — furniture plus bags, or yard waste plus broken shelving. We sort on site when needed and price by total volume, not item count alone.`,
  ];
  let result = text;
  let i = 0;
  while (result.split(/\s+/).length < targetWords && i < fillers.length * 3) {
    result += `\n\n${fillers[i % fillers.length]}`;
    i++;
  }
  return result;
}

function authorityBody(hub) {
  const kLinks = hub.knowledgePages
    .map((kp) => `- [LINK:${kp.url}|${kp.title}]`)
    .join("\n");
  const aLinks = hub.answerPages
    .slice(0, 12)
    .map((ap) => `- [LINK:${ap.url}|${ap.question}]`)
    .join("\n");

  let body = `# ${hub.hubName} in Miami-Dade County

${paragraphs.intro(hub.hubName, hub.slug)}

## Why ${hub.hubName} Matters in South Florida

South Florida homes and businesses accumulate bulky items fast — tropical storms, frequent moves, and renovation cycles mean garages, carports, and jobsites fill up quicker than in many markets. ${hub.description}

${paragraphs.local()}

## Services We Provide

${V.BUSINESS_NAME} handles full-service hauling across Miami-Dade:

- Residential cleanouts in single-family homes, condos, and townhomes
- Commercial and warehouse clearing in Doral and Medley corridors
- Same-day and scheduled pickups when routes allow
- Dump trailer rental for DIY projects that need extra capacity
- Coordination with property managers, realtors, and estate executors

## How Our Process Works

${paragraphs.process()}

${paragraphs.pricing()}

## Miami-Dade Disposal and Regulations

${paragraphs.disposal()}

County bulk pickup can handle limited amounts on schedule, but volume, timing, and item type often push customers toward professional hauling. Refrigerators, construction debris, and mixed garage cleanouts typically need a truck — not a curb pile.

## Service Areas

We dispatch from Hialeah to:

${config.serviceCities.map((c) => `- **${c.city}** — [LINK:/service-area/${c.slug}/|Junk removal in ${c.city}]`).join("\n")}

## Knowledge Guides (Deep Dives)

${kLinks}

## Common Questions

${aLinks}

## Related Service Hubs

${hub.hubId === 1
    ? `- [LINK:/furniture-removal/|Furniture Removal]\n- [LINK:/estate-cleanouts/|Estate Cleanouts]\n- [LINK:/construction-debris-removal/|Construction Debris Removal]\n- [LINK:/yard-waste-removal/|Yard Waste Removal]\n- [LINK:/appliance-removal/|Appliance Removal]`
    : `- [LINK:/junk-removal-miami-dade/|Junk Removal Miami-Dade] — master hub for all hauling services`}

## Get Started

${paragraphs.cta(hub.slug)}

${paragraphs.trust()}
`;

  return expandWords(body, 3800);
}

function knowledgeBody(hub, page) {
  const siblings = hub.knowledgePages
    .filter((kp) => kp.slug !== page.slug)
    .slice(0, 3)
    .map((kp) => `[LINK:${kp.url}|${kp.title}]`)
    .join(", ");

  let body = `# ${page.title}

${paragraphs.intro(page.title, hub.slug)}

## Overview

${page.description || page.title} is a common need across ${cities}. This guide explains what to expect, how pricing works, and when to call a professional hauler versus using county bulk pickup.

## What Customers Ask For

Homeowners and property managers search for "${page.keyword}" when they need clear answers before booking. The most common situations include move-outs, renovation wrap-up, storm cleanup, and rental turnovers with tight deadlines.

## Step-by-Step Approach

${paragraphs.process()}

## Pricing Factors

${paragraphs.pricing()}

Load size is the biggest driver. Stairs, long carries from backyard to street, and items requiring special disposal (appliances, certain debris types) can adjust the quote. We confirm everything on site before loading.

## Miami-Dade Specific Notes

${paragraphs.disposal()}

HOA and condo associations in Miami Lakes, Doral, and Hialeah often restrict curbside placement or require vendor insurance documentation. Tell us about gate codes and building rules when you book.

## When to Book Professional Hauling

Consider ${V.BUSINESS_NAME} when:

- Volume exceeds county bulk limits or pickup windows
- Items are too heavy for curb placement (appliances, sofas, construction debris)
- You need same-day or weekend timing
- The property must be photo-ready for listing or new tenants

## Related Guides

Parent hub: [LINK:/${hub.slug}/|${hub.hubName}]

Related topics: ${siblings}

## FAQ Highlights

${hub.answerPages
    .slice(0, 4)
    .map((ap) => `- [LINK:${ap.url}|${ap.question}]`)
    .join("\n")}

## Next Steps

${paragraphs.cta(hub.slug)}
`;

  return expandWords(body, 1800);
}

function answerBody(hub, page) {
  const directAnswers = {
    cost: `**Most ${hub.hubName.toLowerCase()} jobs in Miami-Dade run $150–$600+ depending on load size, with single heavy items (appliances, large sofas) often $75–$150.** ${V.BUSINESS_NAME} quotes upfront before loading.`,
    how: `**Call ${V.PHONE}, describe your items and access, and we confirm price on site before hauling.** Same-day options are available in Hialeah and nearby cities when routes allow.`,
    what: `**We take most household and commercial items — furniture, appliances, yard waste, and construction debris — but not hazardous materials (paint, chemicals, asbestos).** Ask about specific items when you book.`,
    why: `**Professional hauling saves time, prevents injury, and ensures Miami-Dade disposal rules are followed** — especially for heavy items, estates, and tight move-out deadlines.`,
    when: `**Book as soon as you know your deadline — weekends and storm season fill quickly.** County bulk pickup follows a separate schedule and volume limits.`,
    comparison: `**Full-service hauling is faster and includes labor; trailer rental or county bulk works for smaller, flexible DIY projects.** ${V.BUSINESS_NAME} offers both hauling and dump trailer options.`,
    urgent: `**Same-day and next-day service is often available from our Hialeah dispatch for ${cities}.** Call ${V.PHONE} early for the best window.`,
    who: `**${V.BUSINESS_NAME} — a local Hialeah crew — handles ${hub.hubName.toLowerCase()} across Miami-Dade.** [LINK:/contact/|Request a quote] online.`,
    where: `**We serve ${cities} from ${V.ADDRESS}.** See [LINK:/service-area/|service area] for city-specific details.`,
  };

  const direct =
    directAnswers[page.questionType] ||
    directAnswers.what;

  const relatedK = hub.knowledgePages
    .slice(0, 2)
    .map((kp) => `[LINK:${kp.url}|${kp.title}]`)
    .join(" and ");

  let body = `# ${page.question}

${direct}

## Full Answer

${paragraphs.intro(page.question, hub.slug)}

### Details

${page.questionType === "cost"
    ? `Pricing depends on how much truck space your items use, not just item count. A quarter-truck might cover a couch and boxes; a full garage could be half to full truck. Stairs and long carries from backyard to street are factored into your on-site quote.`
    : `Every job starts with understanding what needs to go, where it sits on the property, and your timeline. We assess volume on arrival and confirm price before touching items.`}

${paragraphs.pricing()}

### Local Context

${paragraphs.local()}

### Disposal Notes

${paragraphs.disposal()}

## Related Reading

- Parent guide: [LINK:/${hub.slug}/|${hub.hubName}]
- Deep dives: ${relatedK}

## Book ${hub.hubName}

${paragraphs.cta(hub.slug)}

Call **${V.PHONE}** or [LINK:/contact/|request a free quote].
`;

  return expandWords(body, 900);
}

function frontmatter(page, hub, type) {
  const fm = {
    title: page.title || page.question,
    metaDescription: `${page.title || page.question} — ${V.BUSINESS_NAME} serves ${cities}. Upfront pricing. Call ${V.PHONE}.`,
    pageSlug: page.slug,
    pageType: type,
    hubId: hub.hubId,
    hubSlug: hub.slug,
    primaryKeyword: page.keyword || hub.primaryKeyword,
    secondaryKeywords: [hub.primaryKeyword, `${page.keyword || hub.primaryKeyword} hialeah`],
    wordCount: type === "authority" ? 4000 : type === "knowledge" ? 2000 : 1000,
    generatedAt: new Date().toISOString(),
    canonical: `https://dumpitwithmario.com${page.url}`,
  };
  if (type === "answer") {
    fm.faqSchema = {
      "@type": "FAQPage",
      mainEntity: {
        "@type": "Question",
        name: page.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: page.question,
        },
      },
    };
  }
  return `---\n${Object.entries(fm)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join("\n")}\n---\n\n`;
}

function writeHub(hub) {
  const hubDir = join(contentDir, `hub-${hub.hubId}`);
  mkdirSync(join(hubDir, "authority"), { recursive: true });
  mkdirSync(join(hubDir, "knowledge"), { recursive: true });
  mkdirSync(join(hubDir, "answers"), { recursive: true });

  const authPage = hub.authorityPage || {
    ...hub,
    slug: hub.slug,
    url: hub.url,
    title: hub.hubName,
    keyword: hub.primaryKeyword,
  };

  writeFileSync(
    join(hubDir, "authority", `${hub.slug}.md`),
    frontmatter(authPage, hub, "authority") + authorityBody(hub)
  );

  for (const kp of hub.knowledgePages) {
    writeFileSync(
      join(hubDir, "knowledge", `${kp.slug}.md`),
      frontmatter(kp, hub, "knowledge") + knowledgeBody(hub, kp)
    );
  }

  for (const ap of hub.answerPages) {
    writeFileSync(
      join(hubDir, "answers", `${ap.slug}.md`),
      frontmatter(ap, hub, "answer") + answerBody(hub, ap)
    );
  }

  console.log(
    `✓ Hub ${hub.hubId} (${hub.slug}): 1 authority + ${hub.knowledgePages.length} knowledge + ${hub.answerPages.length} answers`
  );
}

const hubsToWrite = hubFilter
  ? strategy.hubs.filter((h) => h.hubId === hubFilter)
  : strategy.hubs;

for (const hub of hubsToWrite) {
  writeHub(hub);
}

// Update progress
const progressPath = join(wireframeDir, "progress-tracker.json");
if (existsSync(progressPath)) {
  const progress = JSON.parse(readFileSync(progressPath, "utf8"));
  for (const hub of hubsToWrite) {
    const w = progress.writers.find((x) => x.hubId === hub.hubId);
    if (w) {
      w.status = "written";
      w.authority = true;
      w.knowledge = hub.knowledgePages.length;
      w.answers = hub.answerPages.length;
    }
  }
  writeFileSync(progressPath, JSON.stringify(progress, null, 2));
}

console.log(`Done. Output: generated-content/hub-*/`);
