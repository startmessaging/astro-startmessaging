---
name: blog
description: Run the StartMessaging blog pipeline for one post - research, write, independent review, then cover, inbound links and schedule date. Use when the user asks to write, plan, convert or refresh a blog post in astro-startmessaging, or types /blog.
---

# Blog pipeline

Three agents do the work; you (the main session) conduct. Each agent starts with no memory of this conversation, sees only the message you send it, and returns only its final report. So the hand-over between them is always a **file on disk**, and your message to each one must be complete by itself.

**Repo root** = the folder containing `BLOG_WRITING_GUIDELINES.md` (current directory or `./astro-startmessaging`). Paths below are relative to it.

## Starting an agent

Use the Agent tool with the agent's name (`blog-researcher`, `blog-writer`, `blog-reviewer`).

If that name is not in the list of available agent types (this happens when the session was opened in the parent folder, or the agent files were added after the session started), start a general-purpose agent instead and begin its message with:

> Read `<repo root>/.claude/agents/<name>.md` and follow it exactly as your instructions. Then do this task:

Either way the instructions are the same file.

## New post

1. **Agree the topic.** One primary query, the country folder, and the publish date. If the user gave a topic from the plan in `docs/seo-research-2026-11/04-new-blog-list.md`, pass its row along.
2. **Research.** Start `blog-researcher` with: the query, country, any material the user supplied (paste it in full; the agent cannot see the conversation), and today's date. It writes `docs/briefs/<country>-<slug>.md`.
3. **Stop and show the user** the pattern, the information gain and every gap from the researcher's report. Gaps are questions only the user can answer. Wait for answers, or for "go ahead without". Add the answers to the brief's fact sheet as `real` rows with the date and "supplied by <name>".
   - Verdict "refresh an existing post" → switch to the refresh flow below.
   - No information gain found and none supplied → tell the user; recommend not writing the post.
4. **Write.** Start `blog-writer` with: the brief's path, the publish date, and the author name.
5. **Review.** Start `blog-reviewer` with: the post's path and the brief's path. It is a different agent from the writer on purpose; never ask the writer to review itself.
6. **Fix loop.** On FAIL, send the reviewer's numbered list to `blog-writer` (a new run, with the post path, the brief path and the list). Then review again. Two rounds at most; if it still fails, stop and show the user the remaining findings.
7. **Finish (you, not an agent):**
   ```
   node scripts/check-post.mjs <country>/<slug>
   node scripts/generate-cover.mjs <country>/<slug> --year 2027 --points "a|b|c"
   node scripts/add-inbound-links.mjs <country>/<slug> <slug1> <slug2> <slug3> --write
   ```
   Add one body link to the new post from the pillar post named in the brief. Look at the cover image once. Confirm `publishedAt` is the agreed date (Monday, Wednesday or Friday unless told otherwise; future dates stay off the site until 09:00 IST that day).
8. **Report** to the user: file, pattern, publish date, what the reviewer checked, anything not verified, and every `[[NEEDS]]` still open. Do not commit unless asked.

## Converting or refreshing an existing post

1. Pick the pattern from the post's query (`.claude/skills/blog-rules/patterns.md`).
2. Start `blog-writer` with: "Conversion", the post path, the pattern number and name, and any new facts to add (with their sources).
3. Start `blog-reviewer` with: the post path, the pattern, and "this is a conversion; compare with `git show HEAD:<path>`".
4. Fix loop as above. Bump `updatedAt` only if the post is already live. Covers and inbound links are left as they are.

## Field notes (pattern 8)

Never start the researcher or writer on a field note without real material from the named author. Ask the user the questions first, record the answers in the brief as `real` rows, then run the pipeline from step 4. Screenshots of our own dashboards are valid material: read the figures from them, repeat them back to the user for confirmation, and note the period and what was measured. Do not publish customer names, phone numbers or anything that identifies a customer.

## Rules for the conductor

- Several posts at once: research them in parallel, but put every gap to the user in one message.
- Do not rewrite an agent's output yourself to save a round; send the fix list back. Small mechanical fixes (a description length, a broken link) are fine.
- A reviewer PASS covers what the reviewer says it checked. Relay its "Not checked" list to the user as it is.
- Costs roughly two to three times a single-session post. For a one-line edit to a live post, skip the pipeline and edit directly.
