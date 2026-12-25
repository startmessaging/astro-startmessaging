---
name: blog-rules
description: Core rules for researching, writing and reviewing StartMessaging blog posts (astro-startmessaging). Load before touching any file in src/content/blog, or when asked about blog patterns, openings, honesty rules, frontmatter or the validator.
---

# StartMessaging blog rules (working copy)

This is the short form every blog agent works from. The long form with the reasoning is `BLOG_WRITING_GUIDELINES.md` at the repo root; read a section of it only when this file sends you there. If the two disagree, this file and `src/content/docs/` win, and you report the disagreement.

**Repo root** = the folder that contains `BLOG_WRITING_GUIDELINES.md`. It is either the current directory or `./astro-startmessaging`. Every path below is relative to it. Run scripts from it.

Supporting files in this skill folder:
- `patterns.md` — the eight post patterns. Read the one pattern you are using.
- `brief-template.md` — the brief and fact sheet format the researcher writes and the writer and reviewer read.

## 1. The three rules that override everything

1. **Answer first.** The direct answer to the primary query is in the first two sentences of the post: 40 to 60 words, numbers stated, quotable alone.
2. **Nothing invented.** Every example is real, illustrative or sourced (section 4). No named fictional person or company, no invented quote, no invented result.
3. **One pattern, chosen from the query.** Pick it from `patterns.md` and follow its section order. Do not default to a story.

## 2. Product facts: where truth lives

Never take a product fact from an older blog post. Sources, in order:

| Fact | Source of truth |
|---|---|
| SMS OTP API | `src/content/docs/sms/` |
| WhatsApp API | `src/content/docs/whatsapp/` |
| Plans, prices, features, limits | `src/content/pages/pricing.json`, `src/content/pages/whatsapp/*.json` |
| Meta message rates | Meta's pricing page, linked, with the date read. Never a fixed number of ours. |

Fixed facts:
- SMS OTP (India only): `POST https://api.startmessaging.com/otp/send`, header `X-API-Key`, body `phoneNumber` (+91 format). Leave out `variables` and we generate a 6-digit code; or send your own 4 to 6 digit code as `variables.otp`. ₹0.25 per OTP, charged when the operator confirms delivery; a failed message is not charged. No DLT registration by the customer; a one-time KYC is required.
- **`POST /otp/verify` exists (live since 22 December 2026).** Body `requestId` (the `data.requestId` from the send response; `otpRequestId` is the same id under its older name) and `otpCode`. A code is valid for 5 minutes, allows 3 tries and works once; verifying is free. The customer may also check their own code themselves. An earlier version of this rule said the endpoint did not exist; `src/content/docs/sms/send-sms.mdx` is the source of truth for every endpoint, field, error code and limit. There are no delivery webhooks on the SMS API (poll `GET /messages/:id`), and `GET /wallet/balance` returns the balance.
- **One fixed SMS (from 4 December 2026).** Every OTP goes out as one approved message with no app or brand name in it. `templateId`, `variables.appName` and `variables.expiry` are still accepted and have no effect. Do not write `variables.appName`, do not say the app or brand name appears in the SMS, do not offer custom templates or a custom sender name. Posts published before 4 December may still show it. Report any newer place you see it.
- Do not write "who should not use StartMessaging" framing around DLT-registered senders with their own header and templates. A service for them is being worked out.
- WhatsApp: `https://waba-api.startmessaging.com/api/v1`, header `Authorization: Bearer`. The customer connects their own WhatsApp Business Account; Meta bills messages to it; StartMessaging charges a flat plan with no per-message fee. StartMessaging is a Meta Tech Provider.
- No SDKs. Every code sample is a plain HTTP request.
- Delivery rate: never claim above 99%.
- Do not promise free credits, trials or allowances unless the pricing page states them today.
- Outside India (`br`, `mx`, `id`, `ae`, `tr`, `ng`): WhatsApp only. Never mention SMS OTP, DLT or TRAI. Write in the local language; rules in guideline §2 and §8.

## 3. Post skeleton

```
---
frontmatter (section 6)
---

Opening, 80-150 words, no heading:
  - the answer (first or second sentence, 40-60 words)
  - who this is for and what the post adds
  - one product-page link on a phrase already in the sentence
  Optional: ONE sentence before the answer: a fact, number, date, or a plainly
  hypothetical situation. Never a named person.

## H2 sections in the order of the chosen pattern (4 to 8 H2s in total, FAQ included)
   The first sentence under every H2 answers that H2.

## Frequently Asked Questions
**Q: question as typed in search?**

A: one paragraph, 2-4 sentences.
   (3 to 5 pairs, exactly this format; it feeds the FAQ schema)

---

Closing: one or two sentences, what the reader can do now, then the link.
No recap. No story callback.
```

Never write `# ` (H1) in the body. Never H5 or H6.

## 4. Examples and honesty

| Kind | Reads like | Rule |
|---|---|---|
| Real | "In October 2026 we…", "Across OTPs we sent in Q3…" | True, dated, method stated, supplied by the author. |
| Illustrative | "Say an app sends 20,000 OTPs a month." | Plainly hypothetical. No name, no quote, no claimed result. Outputs are arithmetic shown in the post. |
| Sourced | "Meta's pricing page lists… (read 2 December 2026)." | Primary source linked, date read given. |

Not allowed: a named fictional person or business ("Ravi", "Dr. Mehta's clinic"); an invented quote; a result figure that is not arithmetic shown on the page ("bookings rose", "saved ₹1.9 lakh" with no working); "a customer of ours" unless true and agreed.

**Sample text:** a placeholder business name inside example message or template text ("Acme Travel") is allowed only when the sentence beside it says it is made-up sample data. Prefer text with no name at all ("Thanks for messaging the clinic").

**Missing fact:** write `[[NEEDS: what is missing]]` in the draft and list it in your hand-over. Never fill the gap with a plausible number. The validator fails a post that contains `[[NEEDS`.

**Information gain:** every post contains at least one thing not on page one of the results: our own numbers, a worked calculation, a tested procedure with real output, a decision table, a dated primary-source reading, or our own screenshot or diagram. It is named in the brief.

## 5. Writing rules

- Voice: a senior Indian engineer who has shipped this. Direct, honest about trade-offs, says where we lose.
- Headings are the reader's question or the step's outcome. Not "Overview", "Introduction", "Conclusion".
- Tables for comparisons, numbered lists for sequences, prose for reasoning. Lists of at most 6 items. Markdown tables, not HTML.
- A sentence before and after every code block. Code is complete and would run.
- Every third-party figure has a link or a "read on" date. 1 to 3 external links, to primary sources, never to a direct competitor.
- India: ₹, lakh and crore, Jio, Airtel, Vi, BSNL, TRAI, RBI, DPDP where relevant. Regulatory posts carry: "This is informational content, not legal advice."
- Forbidden words and phrases: furthermore, moreover, additionally, "it's worth noting", "it is important to note", delve, tapestry, nuanced, embark, realm, landscape, ecosystem, leverage, "let's dive in", "in conclusion", "as we all know", "in today's digital", "in this guide, we will".
- No em dashes. No padding. Do not repeat a point in a second section.
- MDX: any `{` outside a code fence or inline code breaks the build. Template variables such as `{{1}}` and `{#var#}` always go in backticks.

## 6. Frontmatter

```yaml
---
title: "50-65 characters, primary keyword near the start; year only for time-sensitive posts (2027 from 1 Dec 2026)"
description: "150-160 characters exactly, primary keyword, ends with a period, no double quotes inside."
publishedAt: "YYYY-MM-DD"    # the schedule: a future date keeps the post off the site until 09:00 IST that day
updatedAt: "YYYY-MM-DD"      # same as publishedAt on a new post
category: "guides"           # tutorials | guides | comparisons | compliance | use-cases | business
country: "in"                # must match the folder
author: "Madhav Dadhich"     # product, engineering, tutorials. "Bhanu Prakash Mahant" for business, compliance, market.
keywords:                    # 6-10, lowercase; the first is the primary keyword and must appear in the first 100 words
  - "primary keyword"
relatedSlugs:                # 2-4 real slugs from the same country folder
  - "existing-slug"
image: "/blog/images/<slug>.webp"   # written by scripts/generate-cover.mjs; do not hand-write
featured: false
summary: "40-60 word direct answer, shown as a Quick answer box above the post. Not a copy of the first paragraph."
---
```

No other fields. No `tags`, no `ogImage`. Slug: lowercase, hyphens, under 60 characters, **no year**, never renamed after publishing. Files are saved with LF line endings and no BOM.

Minimum prose words (a floor, not a target): tutorials 1,200; guides 1,500; comparisons 1,200; compliance 1,000; use-cases 1,200; business 1,000.

## 7. Links

- Internal links: 3 minimum under 1,500 words, 4 up to 2,500, 6 above. Relative paths only. Non-India posts prefix every link with the country (`/br/pricing`).
- One product-page link in the first 300 words: `/otp-api`, `/dlt-free-otp`, `/pricing`, `/whatsapp`, `/auth-api`.
- Only link to blog posts that exist as files. A link to a post with a future `publishedAt` is fine; it renders as text until that post is live.
- Sign-up CTAs: `https://app.startmessaging.com/register` (SMS), `https://waba.startmessaging.com` (WhatsApp, India only; other countries point to `/<country>/contact`).

## 8. Checks before hand-over

```
node scripts/check-post.mjs <country>/<slug>     # must end "0 fail"
```

`scripts/` is local and not in git. If the file is missing, say so in the hand-over and check by hand: title 50-65, description 150-160, 6-10 lowercase keywords, 4-8 H2s, FAQ with 3-5 pairs, link minimums, no forbidden words, no `[[NEEDS`.

After a post passes review, the main session (not a subagent) runs:

```
node scripts/generate-cover.mjs <country>/<slug> --year 2027 --points "a|b|c"
node scripts/add-inbound-links.mjs <country>/<slug> <three existing slugs> --write
```

and adds one body link to the new post from its pillar post. Nobody commits unless the user asks.
