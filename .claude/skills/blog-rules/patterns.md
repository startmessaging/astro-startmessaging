# The eight post patterns

Pick one from the query. Follow its H2 order; the H2 wording is yours. The opening, FAQ and closing rules in `SKILL.md` apply to all of them. The reasoning behind each is in `BLOG_WRITING_GUIDELINES.md` §11A.

| # | Pattern | Query looks like | Usual category |
|---|---|---|---|
| 1 | Answer-first explainer | "what is", "how does X work", "is X legal", "difference between" | guides, compliance |
| 2 | Build tutorial | "send otp nodejs", "set up X", "how to build X" | tutorials, guides |
| 3 | Comparison and alternatives | "X vs Y", "X alternatives", "best X 2027" | comparisons |
| 4 | Cost and data teardown | "X pricing", "X cost", "how much", benchmarks | business |
| 5 | Dated change brief | a rule or platform change with an effective date | compliance, guides |
| 6 | Troubleshooting runbook | "X not working", "X rejected", an error code | guides, tutorials |
| 7 | Industry playbook | "whatsapp for clinics", "otp for fintech" | use-cases |
| 8 | Field note (first-hand) | none needed: something we built, measured or got wrong | business, guides |

## 1. Answer-first explainer

- **Opening:** the definition or verdict in one or two sentences, then the one condition that changes it.
- **H2 order:** How it works (mechanism, not marketing) → The variants or cases → Where it breaks or what it costs → What to do in the reader's situation (a decision table) → FAQ.
- **Proof:** a table, diagram or worked example that makes the mechanism visible; a primary-source link for each rule stated.
- **Close:** the decision in one line, and the next step.
- **Never:** a dictionary definition followed by a sales pitch.

## 2. Build tutorial

- **Opening:** what the reader will have working at the end, in which stack or product, and roughly how long it takes. Then prerequisites as a short list.
- **H2 order:** Setup → Step 1…N, one outcome per step → Run it and check the result → Problems you will hit (table: symptom, cause, fix) → Going to production → FAQ.
- **Proof:** code or settings that were actually run; real response or screen state; versions stated.
- **Close:** what to build next, with links to adjacent tutorials.
- **Never:** scene-setting before the first step. A no-code tutorial follows the same order with settings in place of code.

## 3. Comparison and alternatives

- **Opening:** the verdict by reader type ("pick A if…, B if…"), then how the comparison was done.
- **H2 order:** Summary table (the first H2) → Method and "last verified" date → Each option: best for, price as of date, strengths, weaknesses → Where we lose (required when StartMessaging is a row) → How to switch → FAQ.
- **Proof:** every price and limit sourced and dated; a feature table of at least 8 rows.
- **Close:** the choice by reader type, in two lines.
- **Never:** a table where we win every row.

## 4. Cost and data teardown

- **Opening:** the number the reader came for, then what it leaves out.
- **H2 order:** The headline figure and what it hides → Each cost component → Worked example at three volumes with the arithmetic shown → When the cheaper-looking option really is cheaper → Questions to ask a vendor → FAQ.
- **Proof:** a table the reader can recompute; source and date on every third-party number; our own number stated exactly.
- **Close:** the one-line rule of thumb.
- **Never:** a rate with no date or source.

## 5. Dated change brief

- **Opening:** what changes, on what date, for whom. Three facts in two sentences.
- **H2 order:** What the rule or change says, with the primary source → Timeline table → Who is affected and who is not → What to change in your account or code, as steps → What is still unknown → FAQ.
- **Proof:** a link to the regulator's or platform's own text; vendor-reported items labelled unconfirmed; the not-legal-advice line on regulatory posts.
- **Close:** the nearest deadline and the first action.
- **Never:** vendor rumour stated as fact. Update in place when facts move and say what changed, with the date, at the top.

## 6. Troubleshooting runbook

- **Opening:** the symptom in the reader's words, then the most likely cause and its fix in one sentence.
- **H2 order:** Quick diagnosis table (symptom → likely cause → where to look) → Causes in order of likelihood, each with how to confirm and how to fix → How to tell it is fixed → How to stop it recurring → FAQ.
- **Proof:** real error strings, codes and statuses copied exactly; a check the reader can run.
- **Close:** when to stop debugging and contact the provider.
- **Never:** causes in random order.

## 7. Industry playbook

- **Opening:** the two or three message flows that matter in this industry and what each replaces.
- **H2 order:** The flows, one per H2 or H3, each with trigger, message, timing → Rules specific to the industry (regulator, consent, data) → Cost at a realistic volume (table, assumptions stated) → Setup order → What to measure → FAQ.
- **Proof:** costs computed from stated assumptions; templates or flow outlines the reader can copy.
- **Close:** the first flow to ship.
- **Never:** invented customer results. "A clinic with one receptionist" is an illustration; "the clinic recovered eleven bookings" is an invented result.

## 8. Field note (first-hand)

- **Opening:** what we did or found, in one sentence, with the number.
- **H2 order:** What we set out to do → What we measured and how (method, dates, sample) → What happened, including what went wrong → What we changed → What you can take from it → FAQ.
- **Proof:** the whole post. Real dates, real numbers, our own screenshots or query results.
- **Close:** what we are doing next.
- **Never:** written without material supplied by the named author. No supplied facts means no field note; ask for them or stop.

## Keeping the mix varied

- No pattern is more than 40% of a calendar month's posts.
- Read the openings of the last five published posts in the same country folder and do not repeat their move.
- One strong page per intent. Do not write a second post for a rewording of a query an existing post already answers; propose a refresh of that post.
