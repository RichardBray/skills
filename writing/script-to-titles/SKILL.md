---
name: script-to-titles
description: Write ranked YouTube titles and a paste-ready description from a video script, following the proven structure (upgrade/transform framing, evidence-based title research, scoring, short descriptions). Use when the user asks for titles and a description for a script, wants "titles + desc", or after writing a script and needs its packaging.
user-invocable: true
argument-hint: "[path to script.md]"
---

# script-to-titles

Turn a finished script into ranked titles plus a paste-ready description.
Pipeline: **read script → research → generate → score → report → describe**.

Depends on sibling skills:
- `title-research` (research.py) for evidence
- `title-score` (score.py) for ranking

Resolve sibling paths from this file's directory:
`SCORE="$(dirname "$0")/../title-score/scripts/score.py"` style, or from the
title-research SKILL.md base directory.

## Step 1 — Read the script first

Read the whole script. Extract:
- the real numbers the script can back on camera (use ONLY these in titles)
- conditional claims with notes ("only keep X if the live run fits") — keep
  title candidates safe under every branch of the note, or flag the condition
- the section headings (these become the description chapters)
- sources and links (these become the description links)
- any standing rules (never call X by a nickname, no invented results, etc.)

## Step 2 — Research real titles

Run 2-3 `title-research` research.py queries with different phrasings:
the subject, the drama/angle, the key claim. Extract concrete patterns
(structures, power words, numbers, punctuation).

Honesty: never invent view counts. If the interact scrape fails and the
search fallback returns titles without views, say "views unavailable" in the
report instead of guessing.

## Step 3 — Generate candidates

### Framing (this is the part that matters most)

For tool/agent videos, **benefit-to-viewer framing beats challenge framing**.
Measured: "upgrade/transform Claude" candidates scored 77-83 while "I
challenged Claude" candidates scored 69-78 on the same video. Prefer:

- "Turn [Tool] Into Your [Role] With [N] [Thing]" (role transformation)
- "Give [Tool] [N] New [Thing] With One Free Tool" (upgrade)
- "[Tool] Just Got [N] [Thing]. I Tested the [Kind] Ones" (news angle)
- "One Tool, [N] [Thing]: [Tool] Became My [Role]" (formula + payoff)

Use challenge framing ("I Challenged X to Y") only when the challenge IS the
video's premise, and "How to X" only when the video is a beginner tutorial.

### Rules

- Generate 12-15 candidates across 4+ patterns, all truthful to the script.
- Only numbers the script can show on camera. If the script says "200 plus
  skills", write "200+ Skills", not a made-up exact figure.
- Keep the payoff concrete: role, outcome, or number. No vague "better".
- The featured tool viewers search for (e.g. Claude) goes in the hook; vendor
  plugin names (e.g. Firecrawl Alexandria) go after the payoff in
  parentheses, or stay out of the title and live in the description hook.
  Editorial review confirmed this: "Reduce AI Agent Costs: Firecrawl
  Alexandria + Decision Model" became "How to Reduce AI Agent Costs 53x with
  a Decision Model".
- Prefer the script's own measured multiplier ("53x") over a borrowed
  percentage from someone else's case study ("98%"), when both are on camera.
- Use the phrasing people search ("AI lead scoring"), not a reworded variant
  ("lead scoring with AI"), in titles, keywords and hashtags.

## Step 4 — Score and iterate once

```
printf '%s\n' "T1" "T2" ... | python3 "$SCORE" -
```

Iterate ONCE on the weakest sub-scores of the top half: add a digit, a colon,
a power word. Report the best 10 in a table:

`# | Score | Title | Inspired by (real video + views)`

Always note the score is the title-score heuristic, not vidIQ. Recommend the
top 1-2 with a one-line rationale tying each to the script's actual content.

## Step 5 — Description

Check current-year description best practices with a web search first (the
conventions shift: fold lengths, hashtag limits, Key Moments).

**Keep it short.** The user's preferred length is roughly half of the
"complete" description most guides suggest: hook, one tight summary block,
chapters, links, code line, hashtags. Cut anything a viewer won't act on.

Structure, in order:
1. **Hook** (first 150 chars, the search snippet): primary keyword + core
   claim. No "Hey guys", no "In this video".
2. **Summary**: 3-5 short paragraphs or one block, ~150 words. The video's
   actual beats with natural secondary keywords. No stuffing.
3. **Chapters**: keyword-rich labels matching the script's sections, first
   one `0:00`, rest as `X:XX` placeholders the user fills after the edit.
4. **Links**: sources from the script's Sources section, then CTA link.
   Use each link's final URL, not one that redirects (check with
   `curl -sIL -o /dev/null -w '%{url_effective} %{http_code}' URL`):
   `alexandria.firecrawl.dev` not `firecrawl.dev/alexandria`,
   `alexandria.firecrawl.dev/providers/apollo` not `/apollo`,
   `claude.com/product/overview` not `anthropic.com/claude`. Cite the
   vendor's own announcement over a press-wire release.
5. **Code/offer line**: promo or sign-up line, phrased so it stays true even
   if the offer is unconfirmed ("use the code in the video").
6. **Hashtags**: 3-5 niche-specific at the very end.

Style rules:
- NEVER use em dashes in the description output. Comma, colon, or new line.
- No Oxford comma: "names, titles and company details". Editorial review
  reverts added serial commas.
- No colon reveals ("tag each one: decision maker, fit score..."). Write the
  sentence through: "tag each one as a decision maker, give it a fit score...".
- Describe Firecrawl Alexandria as a data connector for AI agents, not "a
  library of data providers".
- When a figure has two parts, state both ("returned 48 work emails and
  checked 47 as deliverable"), never one number standing in for the other.
- Leave out claims the script flags as unverified or conditional (e.g. don't
  claim a booked call if the script has a note saying the call may not book).
- Output in a single fenced markdown block, ready to paste.

## Report format

1. Top-10 title table (Step 4 format) + recommendations
2. The description block
3. One short notes line: placeholders the user must fill, claims deliberately
   left out, and whether any research views were unavailable
