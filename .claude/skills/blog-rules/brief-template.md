# Brief and fact sheet template

The researcher writes this to `docs/briefs/<country>-<slug>.md`. The writer writes the post from it and from nothing else. The reviewer checks the post against it. `docs/` is local and not in git.

Copy the block below and fill every part. Write "none found" where that is the truth; do not leave a part out.

```markdown
# Brief: <working title>

- Slug: <country>/<slug>          (no year, under 60 characters, not an existing file)
- Date researched: YYYY-MM-DD
- Category: <one of six>          Author: <Madhav Dadhich | Bhanu Prakash Mahant>
- Pattern: <number and name from patterns.md>

## 1. Query and intent
Primary query: "<as typed>"       Intent: know | do | compare | buy | fix
Secondary queries (5-9, lowercase): ...

## 2. What ranks today
| # | URL | Format | Depth | Date | What it lacks |
(top five results, opened and read, not guessed from titles)

## 3. Information gain
The one thing this post will have that those five do not: ...
Where it comes from: <our docs | our data supplied by the author | a calculation | a primary source>

## 4. Business fit
Product page the post sends the reader to, and why this reader would go: ...

## 5. Existing posts
Posts in the same country folder on this or a nearby query (slug, what they cover).
Verdict: new post | refresh <slug> instead.
Three existing slugs to carry inbound links, and the pillar post for the body link: ...

## 6. Fact sheet
Every claim the post may make that is not common knowledge. One row each.

| # | Claim, with exact numbers | Kind | Source (URL or repo path) | Read on | Confidence |
|---|---|---|---|---|---|
| F1 | ... | sourced / real / product | ... | YYYY-MM-DD | confirmed / vendor-reported / unconfirmed |

Product facts are checked against `src/content/docs/` and `src/content/pages/`, not older posts.

## 7. Gaps
Facts the post needs that could not be found, each as the question to put to the author:
- [[NEEDS: ...]]

## 8. Outline
H2 list in the pattern's order, one line each on what the section must establish and which
fact rows (F1, F2…) it uses. The 40-60 word direct answer, drafted.
```

Rules for the fact sheet:

- A row without a source is a gap and belongs in part 7.
- "Vendor-reported" means a company that sells the thing said it. The writer must label it as such in the post.
- Never copy a figure from another blog as fact. Find where that blog got it, or mark it vendor-reported.
- Our own performance numbers (delivery rates, latency, volumes) are "real" only when the author supplied them with a period and a method. Otherwise they are gaps.
