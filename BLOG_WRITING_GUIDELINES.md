# StartMessaging — Blog Writing Guidelines

> **This is the master reference for every blog post published on StartMessaging.**  
> Every human writer and every AI agent generating blog content MUST read and follow this document before writing a single word.  
> Last updated: 2026-11-29 (answer-first opening rule, `summary` field, persona rule, year-rename scope, question-shaped product H2s)

---

## Table of Contents

1. [Project Context](#1-project-context)
2. [Country-Based Blog Strategy](#2-country-based-blog-strategy)
3. [Frontmatter Schema — Required Fields](#3-frontmatter-schema--required-fields)
4. [Content Length & Structure Rules](#4-content-length--structure-rules)
5. [Heading Hierarchy (H1–H6 Rules)](#5-heading-hierarchy-h1h6-rules)
6. [Page Structure Template](#6-page-structure-template)
7. [SEO Rules — Technical](#7-seo-rules--technical)
8. [GEO Targeting Rules](#8-geo-targeting-rules)
9. [Country-Specific Keyword Strategy](#9-country-specific-keyword-strategy)
10. [Internal Linking Rules](#10-internal-linking-rules)
11. [Tone, Voice & Human Writing Rules](#11-tone-voice--human-writing-rules)
11A. [Storytelling-Driven Writing — Keeping Readers Hooked](#11a-storytelling-driven-writing--keeping-readers-hooked)
12. [Category-Specific Rules](#12-category-specific-rules)
13. [What Existing Blogs Get Wrong (Do Not Repeat)](#13-what-existing-blogs-get-wrong-do-not-repeat)
14. [AI Agent Special Instructions](#14-ai-agent-special-instructions)
15. [Blog Publishing Checklist](#15-blog-publishing-checklist)
16. [Quick Reference Card](#16-quick-reference-card)
17. [Cover Images](#17-cover-images)
18. [Year Dating Policy and Refresh Calendar](#18-year-dating-policy-and-refresh-calendar)
19. [Indexing Rules Learned From Search Console](#19-indexing-rules-learned-from-search-console)

---

## 1. Project Context

**StartMessaging** is an India-first SMS OTP & WhatsApp Business API platform.

| Fact | Detail |
|---|---|
| Primary market | 🇮🇳 India — OTP via SMS (non-DLT, DLT), Auth API, WhatsApp |
| Global markets | 🇧🇷 Brazil · 🇲🇽 Mexico · 🇮🇩 Indonesia · 🇦🇪 UAE · 🇹🇷 Turkey · 🇳🇬 Nigeria — WhatsApp only |
| India blog folder | `src/content/blog/in/*.mdx` |
| Other country folders | `src/content/blog/br/*.mdx`, `src/content/blog/mx/*.mdx`, etc. |
| Blog categories | `tutorials` · `guides` · `comparisons` · `compliance` · `use-cases` · `business` |
| India flagship product | OTP API at ₹0.25/OTP, no DLT registration required |
| Global flagship product | WhatsApp Business API — broadcasts, chatbots, OTP, campaigns |

Blog posts are **English by default** for India. Brazil = Portuguese. Mexico = Spanish. Indonesia = Indonesian. UAE = Arabic. Turkey = Turkish. Nigeria = English.

---

## 2. Country-Based Blog Strategy

### India (`/blog/` — folder: `in/`)

India is the primary market. Blog focus: OTP technology, SMS API, DLT compliance, TRAI regulations, India-specific developer tutorials, fintech, e-commerce, edtech, healthcare, compliance, comparisons with global providers (Twilio, MSG91, etc.).

**India content pillars:**
- OTP API integration tutorials (framework-specific: Node.js, Python, PHP, etc.)
- DLT compliance deep-dives
- Industry OTP use cases (fintech, edtech, healthcare, e-commerce, logistics)
- Competitor comparisons (Twilio vs StartMessaging, MSG91 vs StartMessaging, etc.)
- Security & best practices for OTP
- Regulatory compliance (TRAI, RBI, SEBI, IRDAI)
- WhatsApp CRM for Indian teams: shared inbox, campaigns, chatbot flows, WhatsApp Forms, templates, click-to-WhatsApp ads, Meta Tech Provider vs BSP, INR billing and Meta platform changes (this pillar had zero coverage as of November 2026 and is a priority)
- Dated 2027 content: every Meta, TRAI, RBI and DPDP change with a 2027 date gets its own post, published four to eight weeks before the date (see §18 and the local research pack in `docs/seo-research-2026-11/`)

### Brazil (`/br/blog/` — folder: `br/`)

**Language:** Portuguese (pt-BR)  
**Focus:** WhatsApp Business API — e-commerce, broadcasts, chatbots, OTP on WhatsApp, LGPD compliance  
**Tone:** Professional but warm — Brazilian business culture is relationship-oriented  
**Currency references:** BRL (R$)  
**Avoid:** SMS OTP, DLT references — these are India-only products

### Mexico (`/mx/blog/` — folder: `mx/`)

**Language:** Spanish (es-MX)  
**Focus:** WhatsApp Business API for LATAM, e-commerce, customer service automation  
**Currency:** MXN ($)

### Indonesia (`/id/blog/` — folder: `id/`)

**Language:** Indonesian (Bahasa Indonesia)  
**Focus:** WhatsApp API for e-commerce, logistics, customer service  
**Currency:** IDR (Rp)

### UAE (`/ae/blog/` — folder: `ae/`)

**Language:** Arabic (ar)  
**Direction:** RTL — use `dir="rtl"` considerations in content formatting  
**Focus:** WhatsApp API for retail, banking, customer service  
**Currency:** AED (د.إ)

### Turkey (`/tr/blog/` — folder: `tr/`)

**Language:** Turkish (tr)  
**Focus:** WhatsApp Business API  
**Currency:** TRY (₺)

### Nigeria (`/ng/blog/` — folder: `ng/`)

**Language:** English (en-NG)  
**Focus:** WhatsApp API, business messaging, fintech  
**Currency:** NGN (₦)

---

## 3. Frontmatter Schema — Required Fields

Every blog post `.mdx` file MUST begin with this frontmatter block. No exceptions.

```yaml
---
title: "Exact, descriptive H1 title — include primary keyword naturally"
description: "150–160 character meta description. Must include primary keyword. Should read as a natural sentence, not a keyword list. Ends with a period."
publishedAt: "YYYY-MM-DD"
updatedAt: "YYYY-MM-DD"           # Add whenever you meaningfully update the post
category: "guides"                # Must be one of: tutorials | guides | comparisons | compliance | use-cases | business
country: "in"                     # Must match the folder: in | br | mx | id | ae | tr | ng
author: "Madhav Dadhich"          # A named author from src/lib/authors.ts, or "StartMessaging Team"
keywords:
  - "primary keyword phrase"      # 6–10 keywords max. All lowercase. Natural phrases, not single words.
  - "secondary keyword phrase"
  - "long-tail variant"
  - "brand + topic keyword"
relatedSlugs:
  - "related-post-slug-1"         # 2–4 related slugs from the SAME country folder
  - "related-post-slug-2"
image: "/blog/images/your-slug.webp"  # Cover image. Generate it with scripts/generate-cover.mjs (see §17)
featured: false                   # Set to true only for cornerstone/pillar content
canonicalCountry: "in"           # ONLY add this if this post is a DUPLICATE shared across countries
summary: ""                      # Optional. 40-60 word self-contained direct answer; rendered as a "Quick answer" box
---
```

### Frontmatter Rules

- `title`: 50–65 characters. Include the year if writing a "best of" or annual guide (e.g., "2026"). Never wrap in `#` — Astro uses this as the document H1.
- `description`: Precisely 150–160 characters. Count them. Use a tool. Do not exceed 160 — Google truncates.
- `keywords`: 6–10 phrases maximum. Prioritise long-tail, conversational phrases over single words. First keyword = primary keyword (matches title intent). No keyword duplication across `title`, `description`, and `keywords`.
- `publishedAt`: Doubles as the schedule. A post dated in the future is not built: no page, no blog-index or category card, no feed or sitemap entry, and links to it from other posts render as plain text until it is live (`src/lib/scheduled.mjs`). Commit it whenever it is ready; `.github/workflows/publish-scheduled-posts.yml` rebuilds production at 09:00 IST on the day a post is dated. Cadence is three a week (Monday, Wednesday, Friday). Set `updatedAt` to the same date so IndexNow submits the URL on publish day. `astro dev` shows scheduled posts; `SHOW_SCHEDULED=1 npm run build` includes them in a local build.
- `author`: From 26 November 2026 new posts carry a named byline: `"Madhav Dadhich"` (Co-founder) for product, engineering and tutorial posts, `"Bhanu Prakash Mahant"` (Co-founder) for business, compliance and market posts. The name must match a key in `src/lib/authors.ts` exactly; that file supplies the role shown under the name and the `jobTitle` in the Article schema. Older posts keep `"StartMessaging Team"`.
- `category`: Only the six allowed enum values. `tutorials` = code walk-throughs. `guides` = conceptual explanations. `comparisons` = vs posts. `compliance` = regulatory content. `use-cases` = industry applications. `business` = strategy, cost, ROI.
- `relatedSlugs`: Must be real, existing slugs in the same country folder. Verify before adding.
- `canonicalCountry`: Only add if this exact post content is duplicated. Points to the master copy's country folder.
- `image`: Required for every new post. Path is `/blog/images/<file>.webp` and the file lives in `src/assets/images/blog/`. Generate it with `node scripts/generate-cover.mjs <country>/<slug>`, which also writes this field (see §17). The layout uses it as the hero and as the `og:image`; without it the post falls back to the plain generated OG card.

---

## 4. Content Length & Structure Rules

### Minimum & Target Word Counts by Category

| Category | Minimum | Target | Maximum |
|---|---|---|---|
| `tutorials` | 1,200 words | 1,800–2,500 words | 3,500 words |
| `guides` | 1,500 words | 2,000–3,000 words | 4,000 words |
| `comparisons` | 1,200 words | 2,000–2,800 words | 3,500 words |
| `compliance` | 1,000 words | 1,500–2,500 words | 3,500 words |
| `use-cases` | 1,200 words | 2,000–3,000 words | 4,000 words |
| `business` | 1,000 words | 1,500–2,500 words | 3,000 words |

> **CRITICAL:** Posts under 800 words are NOT acceptable for any category. They lack sufficient depth for ranking. Word counts here mean **prose words, excluding fenced code blocks**. A 40-line code sample with 60 words of explanation is a stub, not a tutorial. The November 2026 audit found 119 India posts under 800 prose words and 72 under 300 (mostly `send-otp-*` tutorials and industry `otp-*` stubs); Search Console showed 90 of them as "Crawled, currently not indexed". Those are being expanded or merged. Do not add to that pile. `node scripts/check-post.mjs <country>/<slug>` reports the prose word count.

### Content Density Rules

- Every major section must contain **at least 2 substantive paragraphs** before sub-sections
- No section heading followed immediately by a bullet list with no explanatory prose
- Bullet lists: maximum 6 items per list. If you have more, break into sub-sections.
- Paragraphs: 3–6 sentences. Avoid 1-sentence paragraphs except for deliberate emphasis.
- Code blocks: include a plain-language explanation before AND after every code block
- Tables: use for structured comparisons, pricing, feature matrices — avoid overuse for simple lists

### Required Sections for Every Post

1. **Introduction paragraph** (no heading — appears right after frontmatter, before first H2)
2. **At least 4 H2 sections** with substantive content
3. **FAQ section** (`## FAQ` or `## Frequently Asked Questions`) with **3–5 actual Q&As**
4. **A clear CTA at the end** — link to sign-up, pricing, API docs, or a related product page

---

## 5. Heading Hierarchy (H1–H6 Rules)

### The Rule of One H1

**There is exactly ONE H1 per blog post, and it comes from the `title` field in frontmatter.** Astro generates `<h1>` from `title`. Do NOT write `# Heading` anywhere in the MDX body — doing so creates a second H1 which destroys SEO.

### Heading Structure

```
title: "Your H1 Title Here"   ← H1 — from frontmatter ONLY, never in body
---

[Introduction prose — no heading]

## Section One                 ← H2 — major topic sections (4–8 per post)
### Sub-section                ← H3 — sub-topics within a section
#### Deep detail               ← H4 — use sparingly, only when truly needed
```

### Heading Rules

| Level | Usage | Count |
|---|---|---|
| H1 (`#`) | **Never in body.** Comes from `title` frontmatter | Exactly 1 (auto) |
| H2 (`##`) | Major sections that divide the topic | 4–8 per post |
| H3 (`###`) | Sub-sections within an H2 | 2–5 per H2 max |
| H4 (`####`) | Granular detail, code walk-through steps | Use sparingly |
| H5, H6 | Avoid entirely | 0 per post |

### Keyword-Optimised Headings

- H2s should naturally include **secondary keywords** from your `keywords[]` list
- Do NOT stuff keywords — headings must read naturally to a human
- Use questions in H2/H3 where appropriate ("How does X work?" "When should you use Y?")
- Avoid generic headings: ~~"Overview"~~ ~~"Introduction"~~ ~~"Conclusion"~~ — be specific

### Good vs Bad H2 Examples

| ❌ Bad | ✅ Good |
|---|---|
| `## Overview` | `## Why Indian E-Commerce Platforms Need OTP Verification` |
| `## Pricing` | `## Pricing Comparison: Twilio vs StartMessaging for India OTP` |
| `## FAQ` | `## Frequently Asked Questions About DLT Registration in India` |
| `## Conclusion` | `## Which OTP Provider Should You Choose?` |

### Table of Contents Sidebar ("On this page")

Every blog post layout includes a sticky **"On this page"** Table of Contents (TOC) sidebar on the right side.
- **TOC Requirement:** The TOC is compiled dynamically from the post's H2 (`##`) and H3 (`###`) headings.
- **Why it might be missing:** If a post does not contain any H2 or H3 headings, or if they are improperly formatted, the sidebar will return null and will not render.
- **Layout Integrity:** Wide content like code blocks, preformatted text, or tables can stretch the main grid column and push the sidebar off the screen. To prevent this, the article container uses `min-w-0`, and code blocks must be cleanly enclosed in standard markdown code fences (e.g. ` ```javascript `) to trigger horizontal scrollbars (`overflow-x-auto`) instead of expanding.
- **Standardisation:** To ensure a consistent user experience, **every single blog post** must contain at least 4 H2 headings and relevant H3 sub-headings to guarantee that the TOC sidebar renders. Never publish a blog post without H2/H3 headings.

### Dual-Theme Support (SMS vs. WhatsApp)

All blog pages (both list views and individual post layouts) must dynamically support the brand theme based on their routing country (SMS/India = Persian Blue, Global/WhatsApp = Cyprus Teal).
- **No Hardcoded Brand Colors:** Never use `var(--color-persian)` or specific hex codes for theme components in blog templates or post layouts. Always use dynamic classes like `text-primary`, `bg-primary`, `border-primary`, and their hover/opacity variants.
- **Dynamic Variable Resolution:** The system automatically maps `--color-primary` and related variables in the `html` root element depending on the active country. This guarantees a complete, seamless dual-theme experience.

---

## 6. Page Structure Template

Use this exact structural order for every blog post. Sections marked **[Required]** cannot be omitted.

```mdx
---
[frontmatter — see §3]
---

[**Required**] Opening (NO H2 heading): at most ONE hook sentence (a relatable scenario or
real-world problem), then a 40–60 word self-contained direct answer to the post's primary
query, with the numbers stated plainly (prices, limits, dates). The answer must make sense
if quoted alone, so it can be cited by search and AI answers.
Who is this for? What will they learn? Why does it matter NOW?
Include the primary keyword naturally in the first 100 words.
Do not reuse a persona name across posts (check existing posts before naming a character;
"Kavya" is already used in several). Invent a new name or use an anonymous "a fintech team".

💡 STORYTELLING HOOKS — use one of these patterns to open:
  • "Ravi's fintech app was losing 12% of sign-ups to OTP failures. Here's what he found."
  • "It's 2 AM. Your OTP delivery rate just dropped to 63%. The on-call Slack channel is on fire."
  • "Last month, an Indian e-commerce startup cut OTP costs by 40% — without switching providers."
  DO NOT open with: "In this guide, we will explore…" or "OTP stands for One-Time Password."

[**Required**] ## [First Major Section — What/Why framing]

2–3 paragraphs explaining the core concept or problem.
If a comparison: briefly introduce both sides here.
If a tutorial: show the "before" state / what problem we solve.
Anchor this section to the character/scenario you introduced in the opening.
Build curiosity — present the tension or challenge before revealing the solution.

### Sub-section if needed

Prose + optionally a list or code block.

[**Required**] ## [Second Major Section — How It Works / Deep Dive]

The main content section. Substantive explanation with real-world context.
For India: include rupee figures, TRAI/RBI references where relevant.
For other countries: include local currency, regulations, cultural context.
Weave mini-stories or real-world examples throughout — don't just list facts.
Return to your opening scenario periodically to show progression ("This is where Ravi's
team discovered the actual bottleneck…").

### Sub-section

### Another sub-section

[**Required**] ## [Third Major Section — Practical Application / Steps / Comparison]

For tutorials: working code with language-specific comments.
For comparisons: feature table + pricing table.
For use-cases: real numbers, volume estimates, ROI calculations.
For guides: concrete examples, edge cases, pitfalls.
Frame practical steps as the "resolution" of the tension set up earlier.
Use before/after contrasts to make impact tangible.

[Optional] ## [Fourth+ Major Section — Advanced / Edge Cases / Alternatives]

## [Context-specific section title — cost optimization, migration, when to use X vs Y, etc.]

[**Required**] ## Frequently Asked Questions

**Q: [Question phrased exactly as users type it in Google]?**

A: [2–4 sentence answer. Substantive. No fluff. If the answer warrants more, use a paragraph.]

**Q: [Second question]?**

A: [Answer.]

**Q: [Third question]?**

A: [Answer.]

[3–5 Q&As total. Questions must match real search intent.]

[**Required**] Final CTA paragraph (no heading — just a closing paragraph with a link).
Circle back to the opening story/scenario for closure ("Ravi's OTP delivery rate?
It's now at 98.7% — and his team hasn't touched the DLT portal once.").
```

---

## 7. SEO Rules — Technical

### Question-shaped H2s on product pages

- Product and pricing pages (page JSON, not blog posts) use 2-3 question-shaped H2s, such as "How much does a WhatsApp CRM cost?", each followed by a self-contained answer.

### Title Tag SEO

- **Format:** `[Primary Keyword] — [Brand/Context]` or `[Primary Keyword]: [Benefit/Context]`
- Preferred patterns:
  - `"OTP API for India: The Complete Developer Guide (2026)"`
  - `"Twilio vs StartMessaging for OTP in India: Pricing, DLT, API Comparison"`
  - `"What is DLT Registration? India SMS Compliance Explained"`
- Include the year for time-sensitive guides. **The year goes in the title and description only, never in the slug** (see §18). From 1 December 2026 new dated posts say "2027", not "2026". Never put next year in a title before 1 December.
- Do NOT use clickbait ("You Won't Believe…", "The Secret to…")

### Meta Description SEO

- **Must include:** primary keyword, a concrete benefit or differentiator, implicit CTA
- **Format:** `[Primary keyword action/context]. [Key benefit]. [Differentiator or CTA hint].`
- **No double quotes inside the description** (it is stored in a double-quoted YAML string). Count characters with the validator, not by eye: the November 2026 audit found 141 of 267 descriptions outside 150 to 160.
- Example: `"Learn how OTP verification works in Indian e-commerce platforms. Covers login, COD confirmation, delivery OTP, volume patterns, and cost optimization at ₹0.25/OTP."`

### URL Slug (filename)

- Lowercase, hyphen-separated, no special characters
- Matches primary keyword: `otp-ecommerce-india.mdx`, `twilio-vs-startmessaging.mdx`
- Max 5–6 words, under 60 characters including the `.mdx` extension
- Never change a slug after publishing — 301s must be set up if you do, and every 301 costs indexing. Between September and October 2026 the site lost 46 indexed pages, almost entirely because trailing-slash normalisation and 21 renamed docs and WhatsApp URLs turned indexed pages into "Page with redirect" faster than Google re-indexed the new URLs (see §19).
- **Never put a year in the slug.** `whatsapp-business-api-pricing-india-2026.mdx` has to be renamed and redirected every January. `whatsapp-business-api-pricing-india.mdx` with "(2027)" in the title is refreshed in place and keeps its history.

### Keyword Placement Rules

| Location | Rule |
|---|---|
| Title | Primary keyword, preferably near the start |
| First paragraph | Primary keyword in first 100 words, naturally |
| H2 headings | At least 2 H2s should contain secondary keywords |
| Body | Natural density — aim for 1–2% keyword density, never forced |
| Image alt text | Descriptive, include keyword where naturally fits |
| Internal links | Use keyword-rich anchor text, not "click here" |
| FAQ Q text | Write questions exactly as users search them |

### Structured Data / FAQ Schema

The blog layout automatically generates `Article` + `BreadcrumbList` JSON-LD from frontmatter.  
Your **FAQ section** gets picked up by `lib/jsonld.ts` as `FAQPage` schema IF you follow this exact format:

```mdx
## Frequently Asked Questions

**Q: Your question here?**

A: Your answer here.

**Q: Second question?**

A: Second answer.
```

Do not change this format. Bold `**Q:**` and plain `A:` are the signals the parser uses (`faqFromMarkdown` in `src/lib/jsonld.ts`, called from `BlogLayout.astro`). Keep each answer to one `A:` paragraph: only that paragraph goes into the schema. Put a `---` rule between the FAQ and the closing CTA paragraph.

### Canonical & Duplicate Content

- Each country's blog is canonical for its URL
- If you copy a post across countries (e.g., India + Nigeria for a shared English post), add `canonicalCountry: "in"` to the duplicate's frontmatter
- Never publish identical content in two posts within the same country folder
- Do not create country copies of English pages. Google collapsed 13 of them under "Duplicate, Google chose different canonical" in the October 2026 Search Console export. A localized post is a rewrite in the local language with local currency and regulators, not a copy.
- Blog category pages (`/blog/category/*`) are `noindex`. Do not count on them for discovery; every post needs inbound links from other posts (see §10).

---

## 8. GEO Targeting Rules

### How GEO Works on This Site

The site uses country-based routing:
- India content lives at `/blog/[slug]` (root path)
- Brazil content at `/br/blog/[slug]`
- Other countries similarly prefixed

The `hreflang` tags are auto-generated from the country folder. Google uses these to serve the right version to users in each country.

### Writing for GEO

**Every piece of content must feel written for ONE specific country and market.** A generic international blog post is NOT acceptable. GEO success depends on hyper-local relevance.

#### India GEO Checklist

- [ ] Mention specific Indian context: TRAI, RBI, SEBI, IRDAI, DPDP Act where relevant
- [ ] Use ₹ (INR) for all price references
- [ ] Name Indian telecom operators: Jio, Airtel, Vi (Vodafone Idea), BSNL
- [ ] Reference Indian app stores, platforms: Google Play, App Store (same globally but usage patterns differ)
- [ ] Mention Indian developer frameworks popular in Indian startups (Razorpay, Shiprocket integrations)
- [ ] Reference tier-2/tier-3 city users where relevant for e-commerce/edtech content
- [ ] Mention Indian compliance by name: "DLT platform", "PE-ID registration", "TRAI scrubbing"
- [ ] Use Indian number formatting: "Rs 2,50,000" or "₹2.5 lakh" (not $2,500)
- [ ] Reference COD (Cash on Delivery) for e-commerce — India-specific behaviour
- [ ] Use Indian English variants where appropriate: "crore", "lakh", "startup ecosystem"

#### Brazil GEO Checklist

- [ ] Write in Portuguese (pt-BR), not pt-PT
- [ ] Reference LGPD (Brazil's data protection law, equivalent to GDPR)
- [ ] Use R$ for currency
- [ ] Reference common Brazilian platforms: Mercado Livre, Shopee, Magazine Luiza, iFood, Rappi
- [ ] Mention Pix (Brazil's instant payment system) where relevant
- [ ] Reference Brazil WhatsApp adoption (Brazil has one of highest WhatsApp penetration rates)
- [ ] WhatsApp-only content — never mention SMS OTP or DLT

#### Mexico GEO Checklist

- [ ] Write in Mexican Spanish (es-MX) — use native Latin American terms, avoiding European Spanish (es-ES) idioms (e.g., use "celular" instead of "móvil", "computadora" instead of "ordenador")
- [ ] Reference LFPDPPP (Ley Federal de Protección de Datos Personales en Posesión de los Particulares). Cite the **2025 law** (published 20 March 2025, in force 21 March 2025), which replaced the 2010 law and dissolved INAI; the authority is now the Secretaría Anticorrupción y Buen Gobierno. Do not cite INAI as the regulator.
- [ ] Use $ or $ MXN for currency references
- [ ] Reference common Mexican e-commerce and delivery platforms: Mercado Libre, Amazon México, Coppel, Walmart México, Rappi
- [ ] Mention Mexican payment methods: SPEI (instant bank transfers), OXXO Pay (extremely popular cash payment option)
- [ ] Emphasize high local WhatsApp adoption (businesses using WhatsApp for sales, catalog browsing, and support)
- [ ] WhatsApp-only content — never mention SMS OTP, DLT, or TRAI

#### Indonesia GEO Checklist

- [ ] Write in professional, standard Indonesian (Bahasa Indonesia) suitable for B2B tech and business audiences
- [ ] Reference UU PDP (Undang-Undang Pelindungan Data Pribadi, Law 27/2022) and its implementing regulation GR 33/2026 (in force 16 January 2027: 3x24-hour breach notification, DPO triggers, consent must name third-party recipients, fines up to 2% of annual revenue)
- [ ] Use Rp (IDR) for currency references
- [ ] Reference popular Indonesian e-commerce, ride-hailing, and logistics platforms: Tokopedia, Shopee Indonesia, Bukalapak, Gojek, Grab Indonesia, J&T Express
- [ ] Mention Indonesian payment channels: QRIS (unified QR code standard), GoPay, OVO, DANA, LinkAja, and virtual bank accounts (BCA, Mandiri, BNI)
- [ ] Emphasize local WhatsApp adoption (critical for conversational commerce, order notifications, and verification)
- [ ] WhatsApp-only content — never mention SMS OTP, DLT, or TRAI

#### UAE GEO Checklist

- [ ] Write in formal Modern Standard Arabic (MSA) suitable for business/B2B context
- [ ] Ensure right-to-left (RTL) formatting is properly styled in content code and layout
- [ ] Reference UAE PDPL (Federal Decree-Law No. 45 of 2021 on Personal Data Protection)
- [ ] Use AED (د.إ) for currency references
- [ ] Reference popular UAE/Middle East e-commerce and delivery platforms: Noon, Amazon.ae, Talabat, Careem, Majid Al Futtaim
- [ ] Mention regional payment systems: Careem Pay, Apple Pay, Samsung Pay, domestic credit cards, and Cash on Delivery (COD)
- [ ] Highlight WhatsApp's massive role in customer experience for UAE retail, luxury shopping, and travel
- [ ] WhatsApp-only content — never mention SMS OTP, DLT, or TRAI

#### Turkey GEO Checklist

- [ ] Write in proper, business-level Turkish (tr) suitable for developers and businesses
- [ ] Reference KVKK (Kişisel Verilerin Korunması Kanunu - Turkey's Personal Data Protection Law)
- [ ] Use ₺ (TRY) for currency references
- [ ] Reference common Turkish platforms: Trendyol, Hepsiburada, Yemeksepeti, Getir, n11
- [ ] Mention Turkish payment methods: Troy (national card payment system), BKM Express, and credit/debit card installment options (very common locally)
- [ ] Emphasize Turkey's strong WhatsApp engagement (support, transaction tracking, marketing broadcasts)
- [ ] WhatsApp-only content — never mention SMS OTP, DLT, or TRAI

#### Nigeria GEO Checklist

- [ ] Write in Nigerian English (en-NG) using British spelling conventions (e.g., "optimise", "categorise", "programme")
- [ ] Reference NDPA (Nigeria Data Protection Act, 2023) and the NDPC General Application and Implementation Directive (GAID, effective 19 September 2025): express consent for direct marketing, 72-hour breach notification, annual Compliance Audit Return (next due 31 March 2027)
- [ ] Use ₦ (NGN) for currency references
- [ ] Reference local platforms and fintech integrations: Jumia Nigeria, Konga, Moniepoint, OPay, PiggyVest
- [ ] Mention popular payment gateways: Paystack, Flutterwave, direct bank transfers (highly dominant in Nigeria), and USSD codes
- [ ] Focus on WhatsApp's crucial role in social commerce, customer onboarding, and automated notifications in Nigeria
- [ ] WhatsApp-only content — never mention SMS OTP, DLT, or TRAI

---

## 9. Country-Specific Keyword Strategy

### India — Primary Keyword Clusters

**OTP & Authentication:**
- `otp api india` / `otp api for india`
- `send otp india` / `sms otp india`
- `cheapest otp api india`
- `otp without dlt india` / `dlt free otp`
- `[framework] send otp` — (e.g., `nodejs send otp india`, `python otp api india`)

**DLT & Compliance:**
- `dlt registration india` / `what is dlt sms india`
- `trai sms regulations 2026`
- `sms template approval india`
- `pe id registration india`

**Competitor Comparison:**
- `twilio vs startmessaging`
- `msg91 vs startmessaging`
- `twilio alternative india`
- `cheap sms api india`

**Use Cases:**
- `otp for [industry] india` — ecommerce, fintech, healthcare, edtech, gaming, real estate
- `sms verification [app type] india`
- `whatsapp otp india`

**WhatsApp API (India):**
- `whatsapp business api india`
- `whatsapp otp api india`

### Brazil — Primary Keyword Clusters

**WhatsApp API:**
- `api whatsapp business brasil`
- `whatsapp marketing brasil`
- `chatbot whatsapp brasil`
- `enviar mensagens whatsapp api`
- `whatsapp otp brasil`

**Business:**
- `automação whatsapp empresa`
- `disparo whatsapp em massa`
- `api mensagem whatsapp`

### Mexico — Primary Keyword Clusters

**WhatsApp API:**
- `api whatsapp business mexico`
- `enviar whatsapp masivo mexico`
- `whatsapp marketing mexico`
- `chatbot whatsapp empresa mexico`

### Indonesia — Primary Keyword Clusters

- `api whatsapp bisnis indonesia`
- `kirim pesan whatsapp otomatis`
- `whatsapp business api indonesia`

### UAE — Primary Keyword Clusters (Arabic)

- `واجهة برمجة واتساب الأعمال` (WhatsApp Business API)
- `إرسال رسائل واتساب تلقائية`
- `بوابة واتساب للأعمال الإمارات`

### Nigeria — Primary Keyword Clusters

- `whatsapp business api nigeria`
- `whatsapp marketing nigeria`
- `bulk whatsapp messages nigeria`
- `whatsapp chatbot nigeria`

---

## 10. Internal Linking Rules

### Minimum Internal Links Per Post

| Post length | Minimum internal links | Maximum |
|---|---|---|
| Under 1,500 words | 3 | 6 |
| 1,500–2,500 words | 4 | 8 |
| Over 2,500 words | 6 | 12 |

Two more rules, both enforced by `scripts/check-post.mjs`:

- **One product-page link in the first 300 words.** `/otp-api`, `/dlt-free-otp`, `/pricing`, `/whatsapp` or `/auth-api` (with the country prefix outside India). Anchor it on a phrase already in the sentence, for example "send OTP [without DLT registration](/dlt-free-otp)".
- **Relative paths only.** Never `https://startmessaging.com/...` for our own pages. The only absolute links to our domains are the sign-up CTAs on `app.startmessaging.com`, `waba.startmessaging.com` and `partners.startmessaging.com`.

### Inbound Links (Required for Indexing)

Outbound links from the new post are not enough. Google finds and ranks a page through links **to** it. In the October 2026 Search Console export, 367 of our 518 not-indexed pages were "Discovered, currently not indexed": Google knew the URL from the sitemap but never bothered to crawl it, because nothing on the site pointed at it with any weight.

Before a new post goes live:

1. Add its slug to the `relatedSlugs` of **two or three existing posts in the same cluster**, preferring the strongest ones (over 1,500 words, already indexed). That renders a card link at the bottom of each.
2. Add **one contextual body link** to the new post from the cluster's pillar page, on a natural phrase. Example: the DLT pillar gets "the [annual header renewal](/blog/trai-sender-id-header-renewal-india) step" when the renewal post ships.
3. If the post is a 2027 dated piece, link it from the matching 2026 post's intro as "the 2027 update".

Only after those links exist, request indexing for the new URL in Search Console. A post with zero inbound links can wait months in "Discovered, not indexed".

### Priority Link Targets (link to these whenever naturally relevant)

**Product pages (high priority):**
- `/otp-api` — OTP API product page
- `/features` — Platform features
- `/pricing` — Pricing page
- `/dlt-free-otp` — DLT-free OTP landing (India)
- `/whatsapp` — WhatsApp hub
- `/auth-api` — Auth API (India)

**Conversion links:**
- `https://app.startmessaging.com` — Primary CTA (sign-up / dashboard)
- `https://app.startmessaging.com/register` — Registration page

**Related blog posts:**
- Use `relatedSlugs` in frontmatter for sidebar
- Link inline to related posts using `/blog/[slug]` paths
- Use descriptive, keyword-rich anchor text (not "click here" or "read more")

### Anchor Text Rules

| ❌ Avoid | ✅ Use Instead |
|---|---|
| `click here` | `read our guide on DLT registration` |
| `read more` | `see OTP API pricing for India` |
| `here` | `StartMessaging OTP API documentation` |
| `this link` | `how to send OTP with Node.js` |
| Exact keyword stuffed | Natural phrase that includes keyword |

### Country-Specific Link Formatting (Localized Prefixes)

> [!IMPORTANT]
> Every internal relative link (such as `/docs/...`, `/pricing`, `/features`, `/whatsapp/...`) in blog posts from non-India folders (e.g., `br`, `mx`, `ng`, etc.) MUST be prefixed with their country code to avoid cross-border routing mismatch.
> - **India (`in/`):** Links remain default (e.g., `/docs/whatsapp/webhooks`, `/pricing`).
> - **Brazil (`br/`):** Prepend `/br` (e.g., `/br/docs/whatsapp/webhooks`, `/br/pricing`).
> - **Mexico (`mx/`):** Prepend `/mx` (e.g., `/mx/docs/whatsapp/webhooks`, `/mx/pricing`).
> - **Nigeria (`ng/`):** Prepend `/ng` (e.g., `/ng/docs/whatsapp/webhooks`, `/ng/pricing`).

### External (Outer) Linking Rules

* **Reference Authority Sources:** When discussing regulations or platform specifications, link directly to authoritative domains such as [TRAI](https://trai.gov.in), [Reserve Bank of India (RBI)](https://rbi.org.in), or [Meta Developer Docs](https://developers.facebook.com). 
* **Build Trust:** Citing official specifications (like RFC standards or carrier APIs) establishes credibility with developers and CTOs.
* **Keep It Relevant:** Maintain a limit of 1–3 high-authority external links per article. Do not link to direct competitor services.
* **Open in New Tab:** Not enforceable from Markdown today. The MDX pipeline has no `rehype-external-links` plugin, so plain `[text](https://...)` links open in the same tab. Do not write raw `<a target="_blank">` tags in posts to work around it; if the behaviour is wanted, add the plugin in `astro.config.mjs` once for the whole site.

### Internal Linking Examples
For reference, study how internal linking is structured in these blog posts:
* [dlt-registration-step-by-step-india.mdx](./src/content/blog/in/dlt-registration-step-by-step-india.mdx) — Clean links pointing to template approvals.
* [whatsapp-otp-india-developer-guide-authentication-template-sms-fallback.mdx](./src/content/blog/in/whatsapp-otp-india-developer-guide-authentication-template-sms-fallback.mdx) — Links bridging fallback queues, SMS checks, and DLT schemas.

---

## 11. Tone, Voice & Human Writing Rules

### The StartMessaging Voice

**Professional Developer.** Think: a senior Indian engineer who has shipped OTP in production, knows the TRAI regulations, has debugged DLT rejections, and wants to give genuine, opinionated advice to developers who are building the same thing.

- **Authoritative but not arrogant.** We know this domain. We say things directly.
- **Honest about trade-offs.** If Twilio is better for global SMS, say so. Credibility > defensiveness.
- **Developer-first language.** Developers are our audience. No marketing fluff.
- **India-context aware.** We write for Indian builders, not Silicon Valley readers.

### Tone Guidelines

| Avoid | Use Instead |
|---|---|
| "In today's digital world..." | Jump straight to the topic |
| "It is important to note that..." | Just say the thing |
| "As we all know..." | Don't assume shared knowledge — explain it |
| "Needless to say..." | If it doesn't need saying, don't say it |
| "In conclusion..." | Don't announce the conclusion — just conclude |
| "Leverage" "utilise" "facilitate" | "Use" |
| "The landscape is evolving" | Be specific: what is changing and why |
| Lists of 10+ items without prose | Group and explain |

### Human Writing Markers (Anti-AI Tells to Avoid)

AI-generated content has patterns that readers (and Google) recognise. Actively avoid:

1. **Do not open paragraphs with "In" or "When it comes to"** repeatedly
2. **Do not use transition phrases like** "Furthermore," "Additionally," "Moreover," "It is worth noting that"
3. **Do not use "tapestry" "nuanced" "delve" "embark" "realm" "landscape" "ecosystem"** — these are AI clichés
4. **Do not use rhetorical padding** like "Before we dive in, let's understand the basics"
5. **Do not write in passive voice excessively** — active voice always
6. **Do not repeat the same information** reworded in different sections
7. **Do not open with a dictionary definition** — "According to Merriam-Webster, OTP means..."
8. **Do not write the same sentence structure 3 times in a row** — vary sentence length and construction

### What Good Paragraphs Look Like

❌ **AI-sounding:**
> "In the ever-evolving landscape of digital authentication, it is important to note that OTPs play a crucial role in ensuring the security of user accounts. Furthermore, with the increasing adoption of mobile devices, SMS-based OTP verification has become a cornerstone of modern authentication systems. It is worth noting that this trend is expected to continue in the foreseeable future."

✅ **Human, developer-voice:**
> "OTP verification is the default login mechanism for most Indian consumer apps — and for good reason. A 4-6 digit code that expires in five minutes is simple, works on every phone, and requires no special app. The trade-off is SMS cost and, in India specifically, DLT compliance. Here is exactly how each part works."

### Numbers and Specificity

- Always use real, verifiable numbers where possible
- If estimating, say "roughly" or "approximately" — don't present estimates as facts
- Use Indian number formatting: ₹25,000 not $303. "5 lakh" not "500,000" (though you can write "5,00,000" for formal contexts)
- Include year when citing statistics: "as of 2026" or "2025 data from TRAI"
- Prefer specific over vague: "97-99% delivery rate" not "high delivery rates"

---

## 11A. Storytelling-Driven Writing — Keeping Readers Hooked

> **Core principle: Every blog post should read like a story the reader doesn't want to put down — not like a textbook they're forced to skim.**

Technical content does not have to be boring. The best developer blogs in the world (Stripe's engineering blog, Cloudflare's blog, Basecamp's Signal v. Noise) succeed because they wrap hard technical concepts inside narratives that make you *want* to keep reading. Every StartMessaging blog post must do the same.

### Why Storytelling Matters for Our Blog

- **Retention:** Readers remember stories 22× more than raw facts. A developer who reads a story about an OTP failure at 2 AM will remember StartMessaging's retry logic far better than one who reads a bullet list of features.
- **Engagement:** Story-driven posts have lower bounce rates and longer time-on-page — both direct Google ranking signals.
- **Trust:** When you tell a story that mirrors the reader's own experience, they trust you. Trust converts readers into users.
- **Differentiation:** Most competitor blogs read like dry documentation rewrites. Storytelling makes StartMessaging's content instantly recognizable and shareable.

### The Narrative Arc for Technical Content

Every blog post — even a dry compliance guide — should follow this emotional arc:

```
1. HOOK        → Open with a relatable scenario, problem, or moment of tension
2. CONTEXT     → Establish why this matters (the stakes)
3. TENSION     → Present the challenge, the friction, the "it's not that simple" reality
4. EXPLORATION → Walk through the solution, weaving in technical detail
5. RESOLUTION  → Show the outcome — the before/after, the measurable result
6. CALLBACK    → Circle back to the opening scenario for satisfying closure
```

### Storytelling Techniques — What to Use

#### 1. Open With a Scenario, Not a Definition

The opening is where you win or lose the reader. Never start with a dry definition or generic statement. Use at most one hook sentence (a *moment* the reader recognizes), then give the 40–60 word direct answer from §6. Do not reuse a persona name across posts. The hook should be something the reader can see, feel, or recognize from their own work.

| ❌ Boring Opening (Reader Leaves) | ✅ Story Opening (Reader Stays) |
|---|---|
| "OTP stands for One-Time Password. It is a security mechanism used for authentication." | "Your user is mid-checkout — ₹4,300 in the cart, thumb hovering over 'Place Order.' The OTP arrives 47 seconds late. They close the app. You just lost a customer to a 6-digit number that took too long." |
| "DLT registration is a process mandated by TRAI for all businesses sending SMS in India." | "Priya's SaaS startup hit 50,000 users. Time to scale SMS. She opened the DLT portal, saw 14 form fields, 3 document uploads, and a 7-day approval queue — and immediately Googled 'send OTP without DLT India.'" |
| "In this guide, we will explore WhatsApp Business API and its benefits for Nigerian businesses." | "Chinedu's Lagos electronics shop gets 200 WhatsApp messages a day. He replies to each one manually, between customers. Last Tuesday, he missed a bulk order worth ₦1.2 million because the message got buried. That's the day he searched for 'WhatsApp Business API Nigeria.'" |

#### 2. Use Characters and Scenarios Throughout (Not Just the Opening)

Don't drop the story after the first paragraph. Introduce a relatable character or scenario and **return to them** throughout the post. This creates a narrative thread that pulls the reader forward.

- Introduce the character/scenario in the opening
- Reference them when explaining how a feature solves their specific problem
- Show their "before" state when discussing challenges
- Show their "after" state when presenting the solution
- Close the post by completing their story

**Example narrative thread for a comparison post:**
> *Opening:* "Ankit's edtech startup was paying Twilio ₹0.45 per OTP. At 80,000 OTPs/month, that's ₹36,000 — for a startup burning runway."
> *Mid-post (pricing section):* "At ₹0.25/OTP with StartMessaging, Ankit's monthly spend drops to ₹20,000 — saving ₹1.92 lakh annually."
> *Closing:* "Ankit migrated in 3 hours with two REST calls. The OTP flow his users experience? Identical. The line item on his AWS bill? Very different."
>
> (StartMessaging ships no SDKs. Never mention a Node.js, Python, PHP or Java SDK in stories or code; every example is a plain HTTP request.)

#### 3. Build Curiosity and Tension Before Revealing Solutions

Don't rush to the answer. Let the reader *feel* the problem first. Tension creates the motivation to keep reading.

- **Before explaining a solution**, spend 1–2 paragraphs on why the problem is hard, why naive approaches fail, or what most teams get wrong.
- **Use "but" and "the problem is" transitions** to create micro-tension within sections.
- **Pose questions the reader is already thinking:** "So why not just retry? Because TRAI's scrubbing rules mean a second attempt on the same template within 15 minutes gets blocked."

#### 4. Use Micro-Stories and Concrete Examples Instead of Abstract Claims

Every time you're tempted to write a generic claim, replace it with a specific, concrete micro-story.

| ❌ Abstract Claim | ✅ Concrete Micro-Story |
|---|---|
| "OTP failures can lead to revenue loss." | "A food delivery app in Hyderabad found that every 10-second delay in OTP delivery increased cart abandonment by 3.2%. At 50,000 orders/day, that's 1,600 lost orders — daily." |
| "WhatsApp Business API improves customer engagement." | "A Lagos fashion retailer switched from email to WhatsApp order confirmations. Open rates went from 18% to 94%. Return-related support tickets dropped 40% because customers actually read the sizing guide attached to the confirmation." |
| "DLT registration can be complex." | "One Bengaluru fintech founder described DLT registration as 'filing taxes for your SMSes.' He spent 11 days getting a single template approved — for a 6-digit OTP message." |

#### 5. Vary Emotional Pacing — Don't Be Monotone

Technical writing often falls into a monotone rhythm: explain, list, explain, list. Break this pattern.

- **After a dense technical section**, insert a short, punchy observation or a one-line story.
- **After a dramatic scenario**, follow with calm, methodical technical detail — the contrast keeps readers engaged.
- **Use short paragraphs (even one-sentence paragraphs) for emphasis** after longer explanatory blocks.
- **Rhetorical questions work** when used sparingly: "But what happens when the SMS never arrives?"

#### 6. End With Closure, Not Just a CTA

The final paragraph should do two things: (1) complete the narrative arc from the opening, and (2) naturally lead to the CTA. Don't just bolt on a "Sign up for StartMessaging" at the end.

| ❌ Abrupt CTA | ✅ Story-Closed CTA |
|---|---|
| "To get started with OTP API, sign up at StartMessaging." | "Priya's OTP template? It went live in 4 minutes — no DLT portal, no 7-day wait. If your team is stuck in the same approval queue, you can start sending OTPs in under 5 minutes with StartMessaging's API. [Sign up here](https://app.startmessaging.com/register) and pay ₹0.25 per OTP, nothing else." |

Do not promise free credits, free OTPs or trial allowances in a CTA unless the pricing page states them on the day you publish. Nothing on the site currently does.

### Storytelling Don'ts

- **Don't fabricate real company names or real people.** Use first-name-only fictional characters ("Ravi", "Priya", "Chinedu") or say "a Bengaluru-based fintech startup" — never "Razorpay did X" unless you can cite a public source.
- **Don't make stories longer than the technical content.** The story is the vehicle — the technical content is the payload. Aim for ~20% narrative, ~80% substance.
- **Don't use the same story structure in every post.** Vary your openings: sometimes a scenario, sometimes a striking statistic, sometimes a provocative question, sometimes a before/after contrast.
- **Don't sacrifice accuracy for drama.** Numbers in stories must be realistic and defensible. "47-second OTP delay" is believable. "5-minute OTP delay" stretches credibility.
- **Don't force stories into sections where a clean list or table is better.** Pricing tables, feature matrices, and code blocks don't need narrative wrapping — just ensure the sections *between* them maintain the storytelling thread.

### Storytelling Quick-Reference by Category

| Category | Story Angle |
|---|---|
| `tutorials` | "Dev hits a wall → follows this guide → ships the feature." Frame the tutorial as the developer's journey from problem to working code. |
| `guides` | "Team doesn't understand X → reads this → now they get it." Open with a common misconception or a costly mistake caused by ignorance. |
| `comparisons` | "CTO needs to pick a provider → evaluates both → makes a data-driven choice." Put the reader in the decision-maker's seat. |
| `compliance` | "Startup gets a TRAI notice / audit → scrambles → here's what they should have known." Compliance stories write themselves — use the fear of non-compliance as tension. |
| `use-cases` | "Business in [industry] faces [specific problem] → implements [solution] → sees [measurable result]." Always anchor to a specific scenario with numbers. |
| `business` | "Founder/CTO reviews monthly costs → discovers savings → switches." Lead with the business outcome, not the technology. |

---

## 12. Category-Specific Rules

### `tutorials` — Framework Integration Posts

**Purpose:** Show developers exactly how to send/verify OTP (or use WhatsApp API) in a specific framework.

**Structure:**
1. What problem this solves (1–2 para)
2. Prerequisites (simple list)
3. Step-by-step implementation with **working, runnable code**
4. Error handling and edge cases
5. Testing the integration
6. FAQ

**Code rules:**
- Code must be complete and runnable — no `// ... rest of code here` shortcuts
- Show both send AND verify steps (not just send)
- Include error handling (401, 429, network errors)
- Add inline comments explaining WHY, not just WHAT
- Language-specific: use idiomatic patterns (use Laravel's `Http::` facade in PHP, not raw curl)

**For India tutorials:** The primary use case is always OTP. Include a note about DLT-free delivery.

### `guides` — Conceptual Deep-Dives

**Purpose:** Explain a concept authoritatively. The reader arrives with a question; they leave with complete understanding.

**Structure:**
1. Definition / what it is (concise, specific)
2. How it works (mechanism, not marketing)
3. Where/when it applies
4. Types or variants (if applicable)
5. Strengths and limitations (be honest)
6. Indian/country context
7. How to implement (brief, with links to tutorials)
8. FAQ

**Do NOT:** Write a definition and then immediately try to sell StartMessaging. Establish authority first.

### `comparisons` — Vs. Posts

**Purpose:** Help a developer choose the right tool for their specific situation.

**Rules:**
- Be genuinely fair. If the competitor is better in some areas, say so clearly. This builds trust.
- Always include a **feature comparison table**
- Always include a **pricing table** with real numbers
- Include "When to choose X" AND "When to choose Y" sections
- Include a **migration guide** if relevant
- Include working **code examples from both sides**
- Minimum 8 rows in the feature table

**What makes comparisons fail:**
- Stacking the deck obviously in StartMessaging's favour (readers see through it)
- Outdated pricing (verify before publishing)
- Missing DLT section for India comparisons

### `compliance` — Regulatory Content

**Purpose:** Help Indian businesses understand and meet regulatory requirements.

**Rules:**
- Always cite the specific regulation by name and year: "TRAI's Telecom Commercial Communications Customer Preference Regulations (TCCCPR), 2018 (amended 2023)"
- Include dates of regulations and note when they may change
- Add a disclaimer: "This is informational content, not legal advice. Consult a lawyer for your specific situation."
- Link to official government/TRAI/RBI sources where possible
- Keep factually accurate — do not speculate on regulatory intent

### `use-cases` — Industry Application Posts

**Purpose:** Show how a specific industry uses OTP/WhatsApp messaging, with real-world context.

**Rules:**
- Include **realistic volume estimates** (orders of magnitude, not fake precision)
- Include **cost calculations** using StartMessaging pricing (₹0.25/OTP for India)
- Include **at least one specific sub-use-case** (not just "e-commerce uses OTP" — what specific flow, what specific problem)
- Show the **business impact**: fraud reduction %, conversion improvement, cost savings
- Include a **Sample Cost Calculation** table for India posts

### `business` — Strategy & ROI Posts

**Purpose:** Help business owners and CTOs make decisions.

**Audience:** Non-developer stakeholders who influence API provider choice.  
**Tone:** More accessible, less code-heavy. Business outcomes > implementation details.

---

## 13. What Existing Blogs Get Wrong (Do Not Repeat)

After reviewing the existing blog corpus, these patterns were identified as problematic. **Do not reproduce them in new posts.**

### 🚫 Issue 1: Posts That Are Too Short (Under 800 Words)
* **Status:** **NOT FIXED. In progress (November 2026).**
* **Details:** Seven stubs were expanded in October 2026, but the fence-aware audit on 2026-11-05 counted 119 India posts under 800 prose words and 72 under 300. The 40 `send-otp-*` framework tutorials average 188 prose words. The 18 industry `otp-*` stubs and most `*-fix` posts are 140 to 400 words. Plan: expand the framework tutorials in place (real search demand per framework); merge the industry and fix stubs into pillar posts with 301s so the URL count drops. Full list in the local `docs/seo-research-2026-11/01-blog-audit.md`.
* **Future Reference:** Ensure all future posts adhere to the minimum word counts for their category.

### 🚫 Issue 2: FAQ Section Is a Fake Heading
* **Status:** **FIXED**
* **Details:** Resolved in `what-is-otp.mdx` by implementing 4 real, schema-compliant developer Q&As.
* **Future Reference:** `## FAQ` or `## Frequently Asked Questions` must always be followed by at least 3 real `**Q:**` / `A:` pairs.

### 🚫 Issue 3: Inconsistent HTML Tables vs Markdown in MDX
* **Status:** **PENDING / FUTURE REFERENCE**
* **Details:** Remain aware of this when editing other legacy posts that still contain raw HTML tables.
* **Fix:** Use markdown tables by default. Only use HTML tables if you need complex spanning or custom classes.

### 🚫 Issue 4: Mixed `\r\n` Line Endings Causing Render Artifacts
* **Status:** **FIXED repo-wide on 2026-11-06.**
* **Details:** `scripts/fix-blog-hygiene.mjs --write` stripped the BOM from 140 files and normalised 218 files. 72 of them carried stray mid-sentence carriage returns from the JSX migration, which made git classify them as binary and hide their diffs.
* **Fix:** Always save MDX files with Unix line endings (LF only) and no BOM. Run `node scripts/fix-blog-hygiene.mjs` (dry run) before committing; it reports zero when the tree is clean. The validator fails any post with a BOM or a carriage return.

### 🚫 Issue 5: Country Blogs Are Thin (7 to 8 Posts Each)
* **Status:** **ONGOING**
* **Details:** As of November 2026: Brazil 8, Mexico 7, Indonesia 7, UAE 7, Turkey 7, Nigeria 7. All are structurally sound (1,081 to 1,976 words, FAQ present). The gap is volume and the same seven missing topics in every market: local-currency rate card, Meta Tech Provider vs BSP, local data law, local payments and e-commerce integrations, the October 2026 billing change, verification with local documents, vertical playbooks. The per-market list is in the local `docs/seo-research-2026-11/04-new-blog-list.md` section 4.
* **Fix:** Prioritise Brazil blog content. Target Portuguese keywords, WhatsApp use cases, LGPD compliance, Brazilian e-commerce platforms.

### 🚫 Issue 6: No `updatedAt` on Any Existing Posts
* **Status:** **MOSTLY FIXED.** 242 of 267 posts carry `updatedAt` as of November 2026.
* **Details:** `updatedAt` feeds the sitemap `lastmod` and the IndexNow submission, so bump it only when the content changed in a way a reader would notice. Bumping it on cosmetic edits trains Google to ignore it.
* **Fix:** Add `updatedAt: "YYYY-MM-DD"` whenever you meaningfully update a post.

### 🚫 Issue 7: Some Posts Have Raw `tags` Field Instead of Schema-Compliant Frontmatter
* **Status:** **PARTIALLY FIXED / FUTURE REFERENCE**
* **Details:** Removed `tags` and `ogImage` and added `keywords` in the updated posts. Check other files for similar non-compliant tags fields when modifying them.
* **Fix:** Only use frontmatter fields defined in the content schema. Use `keywords` for keyword data, not `tags`.

### 🚫 Issue 8: canonicalCountry Pointing to Wrong Country
* **Status:** **FIXED**
* **Details:** Removed from `br/whatsapp-business-api-guide.mdx` as the post is a localized translation, not a duplicate.
* **Fix:** `canonicalCountry` must point to a country folder that has an IDENTICAL post (same slug). If the master copy doesn't exist, don't set `canonicalCountry`.

### 🚫 Issue 9: Incorrect API Endpoints and Authentication Headers in Code Snippets
* **Status:** **FIXED**
* **Details:** Corrected across all updated posts. SMS OTP snippets use `https://api.startmessaging.com/otp/send` and `/otp/verify`, `X-API-Key` headers, and the `variables` payload. WhatsApp snippets use `https://waba-api.startmessaging.com/api/v1/messages` with `Authorization: Bearer`.
* **Fix:** Follow the API facts table in §14. SMS OTP: `X-API-Key` and the OTP inside `variables`. WhatsApp: Bearer token and `POST /api/v1/messages`.

### 🚫 Issue 10: Escaped Backticks Inside Code Fences
* **Status:** **PENDING**
* **Details:** Some legacy posts migrated from JSX contain `` \` `` and `\${` inside fenced code blocks, which render as literal backslashes.
* **Fix:** Remove the escapes when editing these posts. See "Code Fences in MDX" in §14. The validator fails a post that still has them.

### 🚫 Issue 11: Posts With No Internal Links in the Body
* **Status:** **FIXED on 2026-11-06.**
* **Details:** 24 posts had zero body links and 103 had fewer than three. Most used absolute `https://app.startmessaging.com` CTAs and nothing else. `scripts/add-internal-links.mjs` added 254 contextual links on phrases already in the prose. Four posts remain under three links (three short localized posts and `top-whatsapp-message-template-tips`).
* **Fix:** Follow §10 for every new post, including the inbound-link rule.

### 🚫 Issue 12: URL Changes That De-indexed Pages
* **Status:** **Lesson recorded. See §19.**
* **Details:** The indexed-page count fell from 199 to 153 between 19 September and 23 October 2026. The cause was our own URL changes (trailing-slash normalisation, 21 renamed docs and WhatsApp URLs, canonicalising 78 locale docs copies), not a Google penalty. Each change was correct on its own; together, on a crawl-starved domain, they removed pages faster than Google re-indexed the replacements.
* **Fix:** Batch URL changes, never rename a published slug without a strong reason, never put a year in a slug, and request indexing of the replacement URLs the same day a redirect goes live.

---

## 14. AI Agent Special Instructions

> This section is specifically for AI models (Claude, Gemini, GPT-4, etc.) generating blog content for this project. Follow these instructions exactly.

### API Facts: Two Separate Products

StartMessaging has two APIs with different hosts, auth headers and keys. Never mix them in one snippet, and never copy one product's header onto the other. The docs under `src/content/docs/` are the source of truth; if a post and the docs disagree, the docs win.

| | SMS OTP API (India only) | WhatsApp API (all countries) |
|---|---|---|
| Docs | `src/content/docs/sms/` | `src/content/docs/whatsapp/` |
| Base URL | `https://api.startmessaging.com` | `https://waba-api.startmessaging.com/api/v1` |
| Auth header | `X-API-Key: sm_live_...` | `Authorization: Bearer sm_live_...` |
| Send | `POST /otp/send` with `phoneNumber` and `variables.otp` (your backend generates the code) | `POST /messages` with `to`, `type` and the matching object (e.g. `template`) |
| Verify | `POST /otp/verify` with `requestId` (the `otpRequestId`) and `otpCode` | No verify endpoint. For WhatsApp OTP your backend generates, stores and checks the code. |
| Status | `GET /messages/:id` | `message.*` webhooks, or `GET /messages/{id}` |
| Duplicate protection | `idempotencyKey` in the request body | `Idempotency-Key` request header |
| Pricing | ₹0.25 per SMS | StartMessaging plan; Meta bills each message to the customer's own WhatsApp Business Account |
| Dashboard | `https://app.startmessaging.com` | `https://waba.startmessaging.com` |

### WhatsApp API Status (All Countries)

- **Status:** The WhatsApp API is live on `waba.startmessaging.com`. Do not describe it as "in development" or "coming soon", and do not add `TODO` comments about final endpoints.
- **Endpoints and auth:** Use the values in the table above, for example `POST https://waba-api.startmessaging.com/api/v1/messages` with `Authorization: Bearer sm_live_...`. Never use `X-API-Key` or `api.startmessaging.com` for WhatsApp.
- **Templates:** Templates are created in the dashboard and reviewed by Meta, not created through the API. Business-initiated messages outside the 24-hour customer service window must be approved templates.
- **Webhooks:** Events are signed with HMAC-SHA256 over `X-SM-Timestamp`, a dot and the raw body, compared with the `v1=` values in `X-SM-Signature`. See `src/content/docs/whatsapp/webhooks.mdx`.
- **Billing:** Customers connect their own WhatsApp Business Account through Meta's Embedded Signup. Meta bills message charges to that account; StartMessaging adds no per-message fee. Link to [Meta's pricing page](https://developers.facebook.com/docs/whatsapp/pricing) rather than quoting Meta rates as fixed numbers.
- **Signup CTAs outside India:** Self-serve WhatsApp signup is currently India only (`WA_SIGNUP_COUNTRIES` in `src/lib/content-tokens.mjs`). For `br`, `mx`, `id`, `ae`, `tr` and `ng` posts, the closing CTA points to the country's contact page (e.g. `/br/contact`) or product page, not a signup link.

### Code Fences in MDX

Write code inside fenced blocks exactly as it should appear. Do not escape backticks or `${` inside a fence: `` `${BASE_URL}/otp/send` `` is correct, `` \`\${BASE_URL}/otp/send\` `` renders the backslashes literally and breaks the example.

### Before You Write Anything

1. **Read this entire document first.** Not just this section — all of it.
2. **Identify the country** — which folder does this post go into? Apply all relevant country rules.
3. **Confirm the category** — which of the six categories applies? Apply all category-specific rules.
4. **Count your keywords** — decide on 1 primary keyword and 5–9 secondary keywords before writing.
5. **Count the post length target** — what is the target word count for this category? Write to meet it.
6. **Verify API Endpoints and Headers** — Always check and confirm the exact documentation (under `src/content/docs/`) before including any API endpoints, request bodies, or integration code snippets in blog posts. Never assume endpoints. The SMS OTP API uses `X-API-Key`; the WhatsApp API uses `Authorization: Bearer` (see the API facts table below).

### Mandatory Writing Constraints

**Structure you MUST follow:**
- [ ] No H1 in the body (`#` is forbidden in MDX body)
- [ ] Opening introduction paragraph — no heading — **must use a story hook** (see §11A)
- [ ] Minimum 4 H2 sections
- [ ] FAQ section with minimum 3 real Q&A pairs in `**Q:** / A:` format
- [ ] Closing CTA paragraph (no heading) — **must circle back to the opening story** (see §11A)
- [ ] All frontmatter fields filled correctly

**Storytelling constraints (see §11A for full details):**
- [ ] Opening paragraph uses a scenario, character, or striking moment — NOT a definition or generic statement
- [ ] At least one relatable character or scenario is introduced and referenced at least 2 more times throughout the post
- [ ] Post follows a tension → resolution arc: the problem/challenge is established before the solution is revealed
- [ ] Abstract claims are replaced with concrete micro-stories or specific examples with real numbers
- [ ] Closing paragraph completes the narrative arc from the opening before delivering the CTA
- [ ] Stories use fictional first-name characters or anonymised company descriptions — never real company names without a citable public source

**Tone constraints:**
- [ ] Do NOT start with "In today's [adjective] world..."
- [ ] Do NOT start with "In this guide/article/post, we will…"
- [ ] Do NOT use: "Furthermore", "Moreover", "Additionally", "It's worth noting", "It's important to"
- [ ] Do NOT use: "delve", "tapestry", "nuanced", "embark", "realm", "landscape", "ecosystem", "leverage" (use "use")
- [ ] Do NOT use passive voice in more than 20% of sentences
- [ ] Do NOT pad content to hit word count — every sentence must earn its place
- [ ] Do NOT repeat the same idea in different sections with different words
- [ ] DO vary sentence length — mix short punchy sentences with longer technical explanations
- [ ] DO vary emotional pacing — alternate dense technical sections with punchy observations or short story beats

**Content accuracy:**
- [ ] All StartMessaging pricing must be exactly ₹0.25/OTP for India (not approximately, not "around")
- [ ] Do NOT invent competitor pricing — use real, cited figures or mark as "approximately"
- [ ] Do NOT invent regulatory requirements — only reference regulations that exist
- [ ] Do NOT claim delivery rates above 99% — the stated range is 97–99%
- [ ] For India: mention "no DLT registration required" where relevant — this is a key differentiator

### Country-Specific AI Rules

**India posts:**
- Default to ₹ or Rs for currency references.
- Include at least one reference to TRAI, RBI, SEBI, IRDAI, or DPDP Act (where the topic warrants).
- Reference at least one major Indian carrier (Jio, Airtel, Vi, BSNL) where relevant.
- Address the developer as a peer using professional Indian English startup terminology (e.g., crore, lakh, tech stack).
- Highlight key differentiator: no DLT registration required for StartMessaging's flagship SMS OTP.

**Brazil posts:**
- Write in Brazilian Portuguese (pt-BR) — never European Portuguese (pt-PT).
- Use "você" instead of "tu" for second-person singular addressing.
- Include at least one reference to LGPD (data protection law) or Meta's official WhatsApp policy.
- Currency: R$ (reais/BRL).
- Focus strictly on WhatsApp Business API capabilities (campaigns, chatbots, broadcasts, verification); do not mention SMS OTP or DLT compliance.

**Mexico posts:**
- Write in Mexican Spanish (es-MX) — use native Latin American terms rather than Castilian Spanish (es-ES) idioms (e.g., use "usted" or professional "tú" appropriately, "celular" instead of "móvil", "computadora" instead of "ordenador").
- Reference LFPDPPP (personal data protection law).
- Currency: $ or $ MXN (Mexican Peso).
- Focus strictly on WhatsApp Business API capabilities; do not mention SMS OTP or DLT compliance.

**Indonesia posts:**
- Write in standard, professional Indonesian (Bahasa Indonesia) suitable for B2B tech and business audiences.
- Reference UU PDP (Personal Data Protection Law).
- Currency: Rp (Indonesian Rupiah).
- Focus strictly on WhatsApp Business API capabilities; do not mention SMS OTP or DLT compliance.

**UAE posts (Arabic):**
- Must be written in right-to-left (RTL) format.
- Use formal Modern Standard Arabic (MSA) suitable for UAE/Gulf B2B commerce and enterprises.
- Reference UAE PDPL (Federal Decree-Law No. 45 of 2021 on Personal Data Protection).
- Currency: AED or د.إ (UAE Dirham).
- Focus strictly on WhatsApp Business API capabilities; do not mention SMS OTP or DLT compliance.

**Turkey posts:**
- Write in proper, business-level Turkish (tr) suitable for B2B tech communication.
- Reference KVKK (personal data protection law).
- Currency: ₺ (Turkish Lira).
- Focus strictly on WhatsApp Business API capabilities; do not mention SMS OTP or DLT compliance.

**Nigeria posts:**
- Write in Nigerian English (en-NG) using British spelling conventions (e.g., "optimise", "categorise", "programme").
- Reference NDPA (Nigeria Data Protection Act).
- Currency: ₦ (Nigerian Naira).
- Focus strictly on WhatsApp Business API capabilities; do not mention SMS OTP or DLT compliance.

### Validation Before Submitting

AI agents must self-check against this list before finalising:

```
[ ] title: is 50–65 characters?
[ ] description: is 150–160 characters exactly?
[ ] keywords: 6–10 items, all lowercase?
[ ] category: one of the 6 allowed enum values?
[ ] country: matches the intended folder?
[ ] relatedSlugs: all slugs actually exist in the same country folder?
[ ] No H1 (#) in the body?
[ ] At least 4 H2 sections?
[ ] FAQ section with at least 3 real Q&A pairs?
[ ] Post meets minimum word count for its category?
[ ] No AI clichés ("delve", "leverage", "Furthermore", etc.)?
[ ] Country-specific requirements (local currency, native context, regulations, languages) met?
[ ] All internal links use relative paths with country-specific prefixes (e.g. /mx/docs/whatsapp/webhooks for Mexico) unless default routing is required?
[ ] No raw `tags:` field in frontmatter?
[ ] Line endings are LF (Unix), no BOM?
[ ] image: set and the file exists in src/assets/images/blog/ (scripts/generate-cover.mjs)?
[ ] Slug has no year in it?
[ ] At least one product-page link in the first 300 words?
[ ] Inbound links added: slug placed in relatedSlugs of 2-3 existing posts, plus one body link from the pillar?
[ ] No SDK mentions, no free-credit promises, no "coming soon" for WhatsApp?
[ ] node scripts/check-post.mjs <country>/<slug> reports 0 FAIL?
```

Run the validator last. It checks every mechanical item in this list and prints `ok`, `WARN` or `FAIL` per rule. A post with any `FAIL` is not ready.

---

## 15. Blog Publishing Checklist

Use this before every post goes live.

### Content Quality

- [ ] Met minimum word count for the post's category
- [ ] Opening paragraph uses a story hook — scenario, character, or striking moment (see §11A)
- [ ] Opening paragraph sets context without a heading
- [ ] At least one narrative thread (character/scenario) runs through the post, referenced 2+ times
- [ ] 4–8 H2 sections with meaningful, keyword-informed titles
- [ ] No orphan H2s with only 1 paragraph — each section has substance
- [ ] FAQ section has 3–5 real questions and complete answers
- [ ] Closing CTA links to sign-up or relevant product page AND circles back to the opening story
- [ ] All code blocks are syntactically correct and runnable
- [ ] No passive "AI voice" phrases (see §11)
- [ ] Post follows a tension → resolution arc, not a flat info-dump (see §11A)

### Frontmatter

- [ ] `title` is 50–65 characters
- [ ] `description` is 150–160 characters
- [ ] `publishedAt` is a valid YYYY-MM-DD date
- [ ] `category` is one of 6 allowed values
- [ ] `country` matches the folder the file is saved in
- [ ] `keywords` has 6–10 items, all lowercase
- [ ] `relatedSlugs` are real existing slugs in the same country folder
- [ ] No extra fields (`tags`, `ogImage`, or others not in the schema)

### SEO & Technical

- [ ] No H1 (`#`) in the body
- [ ] Primary keyword appears in first 100 words
- [ ] At least 2 H2 headings contain secondary keywords naturally
- [ ] Internal links use relative paths, not absolute URLs, and include country-specific routing prefixes (e.g. /mx/docs/whatsapp/webhooks) for non-India posts
- [ ] All internal links resolve (test them)
- [ ] Tables use markdown syntax (not raw HTML) unless absolutely necessary
- [ ] File saved with LF line endings and no BOM
- [ ] Cover image generated (`node scripts/generate-cover.mjs <country>/<slug>`) and `image:` set
- [ ] Slug contains no year
- [ ] `node scripts/check-post.mjs <country>/<slug>` reports 0 FAIL
- [ ] Inbound links: slug added to `relatedSlugs` of 2-3 existing posts and linked once from the pillar post
- [ ] After deploy: URL requested for indexing in Google Search Console (IndexNow runs automatically on Vercel builds for same-day changes)

### Country/GEO

- [ ] Content is specific to the target country (not generic international)
- [ ] Currency is correct for the country
- [ ] Local regulatory context included where relevant
- [ ] Local platform/app references included where relevant (India: Jio/Airtel; Brazil: Mercado Livre/Pix; etc.)

---

## 16. Quick Reference Card

```
MINIMUM WORDS:  tutorials 1200 | guides 1500 | comparisons 1200
                compliance 1000 | use-cases 1200 | business 1000

TITLE:          50–65 chars | include primary keyword
DESCRIPTION:    150–160 chars EXACTLY | include primary keyword
KEYWORDS:       6–10 items | all lowercase | long-tail phrases

H1:             FROM FRONTMATTER TITLE ONLY — never in body
H2:             4–8 per post — major sections
H3:             2–5 per H2 — sub-sections
H4:             rarely — deep detail only
H5/H6:         never use

REQUIRED SECTIONS:
  1. Opening paragraph — STORY HOOK (scenario/character/moment)
  2. 4+ H2 sections — maintain narrative thread throughout
  3. FAQ (3–5 real Q&As in **Q:** / A: format)
  4. Closing CTA — circle back to opening story

STORYTELLING ARC (every post):
  HOOK → CONTEXT → TENSION → EXPLORATION → RESOLUTION → CALLBACK
  Open with a moment. Build the problem. Walk through the solution.
  Close by completing the story. (~20% narrative, ~80% substance)

INDIA SPECIFICS:
  Currency: ₹ or Rs (₹0.25/OTP is fixed — never change)
  Carriers: Jio, Airtel, Vi, BSNL
  Regulations: TRAI, RBI, SEBI, IRDAI, DPDP Act
  Key differentiator: No DLT registration required

IMAGE:          image: "/blog/images/<slug>.webp" — node scripts/generate-cover.mjs <country>/<slug>
SLUG:           lowercase-hyphens, under 60 chars, NO YEAR, never renamed
LINKS:          3-12 relative internal links | 1 product page in first 300 words
                + INBOUND: relatedSlugs of 2-3 existing posts + 1 body link from the pillar
YEAR:           "2027" in title and description from 1 Dec 2026 (see §18)
VALIDATE:       node scripts/check-post.mjs <country>/<slug>  → 0 FAIL before publishing

FORBIDDEN PHRASES:
  "In today's digital world" | "It is important to note"
  "In this guide, we will explore" | "X stands for [definition]"
  "Furthermore" | "Moreover" | "Additionally"
  "delve" | "tapestry" | "nuanced" | "leverage" | "ecosystem"
  "Let's dive in" | "In conclusion" | "As we all know"

FORBIDDEN IN FRONTMATTER:
  tags: [...]   ← use keywords: instead
  ogImage:      ← not in schema
  Any field not in content.config.ts schema
```

---

## 17. Cover Images

Every new post gets a cover in the same visual language as the 35 hand-made covers already in `src/assets/images/blog/`: category pill, country chip with flag and year, large title, accent bar, three highlight lines, StartMessaging logo, and a themed illustration (phone with OTP boxes for SMS posts, chat bubbles and a template card for WhatsApp posts). Indigo palette for SMS and OTP, mint for WhatsApp, matching the site themes.

```
node scripts/generate-cover.mjs in/my-new-post
node scripts/generate-cover.mjs br/meu-post --points "Ponto 1|Ponto 2|Ponto 3" --year 2027
node scripts/generate-cover.mjs in/my-new-post --out preview.webp     # preview only
```

- Output: `src/assets/images/blog/<slug>.webp` (non-India posts are prefixed with the country code: `br-meu-post.webp`), 1536x1024, WebP.
- The script sets `image: "/blog/images/<file>.webp"` in the frontmatter unless the post already has one or `--out` was used.
- Highlight lines default to the post's first three H2 headings (FAQ excluded), clipped to 46 characters. Pass `--points` when the H2s are too long or not self-explanatory. Write the points in the post's language.
- Theme is detected from the country folder and the title; pass `--theme sms` or `--theme whatsapp` to override.
- Arabic (`ae/`) covers are mirrored (illustration left, right-aligned text) and rendered with IBM Plex Sans Arabic. The two font files live in `scripts/fonts/` (not committed); download `IBMPlexSansArabic-Regular.ttf` and `-Bold.ttf` from `github.com/google/fonts/tree/main/ofl/ibmplexsansarabic` on a new machine. The script says so if they are missing.
- Card and phone labels in the illustration are localized per country folder (pt, es, id, tr, ar, en). Add a language to `CARD_TEXT` in the script before using it for a new market.
- Run it after the post is final, because the highlight lines come from the headings. Re-run it if the title changes.
- Do not regenerate covers for the existing 216 posts without one; they use the generated OG card and that is fine until they are expanded or merged.

## 18. Year Dating Policy and Refresh Calendar

Searchers add the next year to queries from December and the volume peaks January to March. Competitor research on 2026-11-05 found no 2027-dated pages in our categories, so being first matters.

- **Title and description carry the year. The slug never does.** Refresh in place; the URL keeps its age and links.
- **From 1 December 2026, every new time-sensitive post says "2027".** Pricing, "best of", regulation, trends, roundups.
- **Refresh pass each December and January:** change "2026" to "2027" in the title, update the facts, bump `updatedAt`. 22 existing files across `src/content/blog/*/` contain 2024, 2025 or 2026 in the filename. The rename batch is limited to the annual pricing posts, chosen from Search Console data: each gets a new year-free slug with a 301 from the old one, done in one batch so the redirect cost lands once. All other dated slugs keep their URL and only get their titles refreshed.
- **Rename batch done 2026-11-29.** The six annual pricing slugs were renamed to year-free slugs with permanent 301s in `vercel.json` (old to new, same country prefix): `whatsapp-business-api-pricing-india-2026` to `whatsapp-business-api-pricing-india`; `whatsapp-business-api-pricing-nigeria-2026` to `whatsapp-business-api-pricing-nigeria`; `whatsapp-business-api-ucretli-mi-fiyatlandirma-2026` to `whatsapp-business-api-ucretli-mi-fiyatlandirma`; `harga-whatsapp-business-api-resmi-2026` to `harga-whatsapp-business-api-resmi`; `precio-api-whatsapp-business-mexico-2026` to `precio-api-whatsapp-business-mexico`; `preco-api-whatsapp-business-brasil-2026` to `preco-api-whatsapp-business-brasil`. All remaining dated slugs keep their URLs.
- **Dated posts are published four to eight weeks before the date** they target (INR billing cut-off 1 January 2027, Graph API v21 removal 21 January, new-account marketing cut-off 13 April, DPDP full obligations 13 May, Brazil BRL cut-off 30 June, Cloud API marketing sunset 13 October, government free messages end 31 December). Later than that and the post misses the search peak.
- **"Best of" roundups** need a methodology section, a "last verified" date, and an honest StartMessaging row. Quarterly refresh.
- The dated timeline with sources is in the local `docs/seo-research-2026-11/03-2027-timeline.md`. Verify any vendor-reported Meta figure against Meta's pricing page before publishing numbers.

## 19. Indexing Rules Learned From Search Console

Search Console export to 23 October 2026: 153 of 671 known pages indexed. Not indexed: 367 "Discovered, currently not indexed", 90 "Crawled, currently not indexed", 27 "Page with redirect", 13 "Duplicate, Google chose different canonical", 8 "Alternate page with proper canonical", 7 noindex, 4 not found. The indexed count had fallen from 199 on 19 September.

What that means for writers:

1. **Google is not crawling most of what we publish.** 367 pages were known and never fetched. New posts go into that queue unless something strong links to them. The inbound-link rule in §10 is not optional.
2. **Thin pages get crawled and rejected.** 90 pages were fetched and left out. That is the under-800-word list. Expanding or merging them raises the whole domain's quality signal.
3. **Fewer, stronger URLs beat more URLs.** Merge overlapping posts (the audit found ten cannibalising clusters: DLT, DPDP, voice OTP, SIM swap, passkeys, SEBI, TRAI, smishing, OTP fraud, WhatsApp pricing). One pillar per intent.
4. **URL changes are expensive.** See Issue 12. Batch them, redirect them, and request re-indexing the same day.
5. **Hold volume until the indexed line turns up.** Publish the dated pieces regardless, but scale to 8 to 12 posts a month only after Search Console shows the indexed count rising for two consecutive weeks.
6. **Measure in Search Console, not in rankings.** Baseline 23 October 2026: 153 indexed, about 135 impressions a day. Targets: 250 indexed and 400 impressions a day by 31 January 2027; 400 and 1,500 by 30 April 2027.

---

> **Questions about these guidelines?** Update this document. It is a living reference.  
> When industry regulations change (TRAI, RBI, Meta policies), update the relevant sections here first, then update affected blog posts.  
> All AI agents must re-read this file at the start of every blog-writing session — do not rely on cached context.
