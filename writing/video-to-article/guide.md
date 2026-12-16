# Video to Article: Authoring Guide

These articles are written to rank in Google and to be quoted by AI answer engines (Google AI Overviews, ChatGPT, Perplexity). Every structural rule below serves that. A section that reads well but can't be lifted out of the page as a standalone answer is wrong.

Where the site has its own writing rules, they win over this guide.

---

## Sources first, no invention

Every fact, step and code snippet comes from one of three sources, in this order:

1. **The demo script or code**: exact code, exact sequence of what's shown. Scripts often mark ad-libs, so check the transcript for what was added on the day.
2. **The transcript**: what was actually said. Use it for accurate claims and to catch anything the script glosses over.
3. **The product's official docs**: to verify and expand on claims the video makes in passing ("does this work without an API key?", "is this parameter required?").

If something is unclear or missing from all three, ask before inventing it.

---

## Target query

Pick the search query before writing a word. The video was made for a feed; the article is made for a query. Articles titled after the video don't rank.

1. Write down 3-5 queries a developer would type when they have the problem the video solves ("scrape paginated website", "monitor website changes api"). Prefer question-shaped and 5+ word queries; those are the ones AI Overviews answer.
2. Search each one. Note what ranks (vendor blogs, docs, Reddit, YouTube), how the top titles and H2s are phrased, and which sub-questions they answer. Pick the query where an article grounded in this video can be the most complete answer.
3. The chosen query goes in the `title`, the slug, the first sentence of the body, the `description`, and at least two `##` headings (variants are fine).
4. Each sub-question the top results answer becomes a `##` section or an FAQ. A page that answers several related sub-questions is far more likely to be cited than one that answers only the headline.

Record the query and the sub-question list in the PR description so a reviewer can check coverage.

---

## Frontmatter

Match the site's existing posts. The fields these articles need, under whatever names the site uses:

| Field | Notes |
|-------|-------|
| `title` | Written for the query, not copied from the video. About 60 characters, since the site usually appends its name. Title Case. |
| `slug` | The query, hyphenated. |
| `description` | About 155 characters. Often rendered as the lead paragraph, so don't repeat it as the body's first line. |
| `date` | Publication date. |
| video id | Whatever the site uses to embed the video and put the post in a videos feed. |
| `image` | Card and social image: the video thumbnail, downloaded, converted to `.webp` and committed. Never hotlinked. |
| `categories` | Normal categories, plus the videos category if the site has one. |
| `keywords` | The query and the phrasings the headings and FAQs use. |
| `faqs` | 5-10 question and answer pairs, if the site renders FAQ schema. |

### Title: for the query, never the YouTube title

YouTube titles are written for curiosity ("This Fixed the Pagination Bug in Every AI Agent"). The article's `title` becomes the page's `<title>`, which Google matches against real searches: "How to Scrape a Paginated Website with Python". Descriptive, keyword-forward, still accurate. The two don't need to match.

When the post has a headline result, put it in a "How to" title: "How to Cut AI Agent Costs 50x with a Router Model", not "Agent Costs: Product A + Product B". Product names go in the description and body.

### FAQs

An answer engine quotes an answer without its question, so every answer opens with the product or subject named ("Tool X works in Cursor because..."), never "Yes." or "You can...".

- Each `question` reads like a real search query a developer types when hitting this problem ("Does Tool X support offset-based pagination?"), not a recap of the article ("Why use Tool X?").
- Each `answer` is 2-4 self-contained sentences, plain text. Name a page rather than pasting a bare URL.
- Where an FAQ covers the same ground as a body section, phrase the two differently and keep the FAQ shorter. Near-identical text competes instead of reinforcing.
- Coverage check after drafting: definition, versus the obvious alternative, setup, the gotcha people hit first, adjacent uses. Then rewrite each as the specific query someone would type.

---

## Structure

The unit of the article is a self-contained section: a question-shaped `##` heading, a direct answer, then the detail. The body is not a narrated walkthrough of the video; the video is embedded for that.

1. **TL;DR first**, before anything else in the body. A bold `**TL;DR:**` line, about 3 bullets, a horizontal rule, then the video embed, then the opening paragraph. Each bullet opens with a bold claim that answers the query and carries a concrete fact from a published source: the step, the real env var or call name, the caveat. Keep the demo's own results and costs out of the TL;DR; they belong in the sections that show the run.
2. **Opening paragraph**: the query answered in 2-3 sentences, keyword in the first sentence, key nouns bolded. No "Hi, I'm X", no screen narration ("as you can see").
3. **Question-shaped `##` headings.** Every `##` is a question ("What is a Convex component?") or a "How to ..." statement. Sentence case. Each reads as a complete search query on its own and names the product or thing: "Getting an API key" is wrong, "How do you get a Tool X API key, and do you need one?" is right.
4. **Answer capsule.** The first paragraph under every `##` is a 20-75 word direct answer with no code. It names entities explicitly ("Tool X's `/monitor` endpoint", not "it") and carries the specific: the default, the number, the command. Link a product the first time it's named. Steps, code and screenshots follow it.
5. **Definitions before use.** Any term that isn't common developer vocabulary gets defined the first time it appears, in its own `## What is X?` section (2-4 sentences, no code) or one sentence inline. Mechanical test: if a heading or snippet uses a term the article hasn't defined yet, define it above.
6. **API key answer**, when the video uses an API. Its own section only when there's more to say than "yes"; otherwise an italic note in the section that introduces the feature. Say whether it works without a key, what signing up adds, and where the key goes.
7. **Setup section**: the easiest official install path first (plugin, marketplace, one-click), manual config as the fallback. Then the SDK or language the walkthrough uses, links to the alternatives, install command, client setup, first call. Any procedure of three or more steps is a numbered list, one action per item, ending with what the reader now has.
8. **One section per feature, sub-question or decision**, ordered by the reader's questions rather than the video's timeline (usually: what it is, setup, the main task, options, what goes wrong, when to use something else). Inside each: capsule, code, then a paragraph after every code block saying what each call returns and what each variable is used for next.
9. **At least one table**, and one wherever two things are compared. A comparison table ends with a "Use it when" row so it recommends instead of only listing. Good candidates: parameters and defaults, before vs after, options for a setting, the steps summarised.
10. **When to use something else**, near the end, if the transcript gives you material for it. Skip it rather than invent one. Its heading still names the products ("When should you use X instead of Y?").
11. **Closing line**: one sentence tying it together, then an italic link to the docs.

No "What you'll build" list, and no body FAQ heading if the site renders the FAQ list from frontmatter.

---

## Framing: the product, not the demo

When a video demos a product by building an app with it, the article is about the product.

- **Open with what the reader wants to do**, not "I wanted to build X".
- **The demo app gets one paragraph**: what it is, a link, and a note that the last section shows how to build your own.
- **"Build your own" comes last.** Its heading names the use case people search for, not the editor it was built in.
- **A build prompt names the exact calls** the agent should make, and says which of them cost money.
- **Tool choices in the demo are choices.** Where it uses a runtime or framework, say the reader can use anything.
- **Code comes from the current docs**, not the demo repo. Package names and imports change.
- **Re-check every number against live data.** A demo UI can be wrong. Put the date you rechecked in the PR description, not in the prose ("as of ..." reads badly and ages).

---

## Notes, prompts and asides

- **Asides use an italic line**, not a blockquote: `_Note: The free tier caps this at 500 pages._` Blockquotes are for actual quotes.
- **Prompts go in a ```` ```text ```` block**, wrapped by hand at about 75 characters so nothing scrolls sideways. Never in italics, never a screenshot.
- **`Also read:` for a tangent** the article skips, as one italic line at the end of the section, only if the post isn't already linked inline there.
- **Embed a tweet** the video shows rather than describing it, using the site's existing embed pattern.

---

## Never invent URLs

Every URL has to be one you confirmed, not one assembled from a plausible pattern. Dead links are the most common hallucination in these posts.

- Internal posts: link by the post's actual slug or URL, which often differs from its filename.
- Docs and product pages: open or curl them.
- Every URL in the finished post returns a 200, not a redirect. Replace a 301/308 with where it lands.

If you can't confirm a link, name the thing without linking it.

```bash
for u in $(grep -oE '\]\(https?://[^)]*\)' <post> | sed 's/](//;s/)$//' | sort -u); do
  printf "%s %s %s\n" "$(curl -so /dev/null -w '%{http_code} %{redirect_url}' "$u")" "$u"
done
```

---

## Screenshots and images

Screenshots pulled from the video make the article skimmable and give each section a payoff.

- **`.webp` only, committed with the post**, referenced by a root-relative path. No `.jpg`/`.png`, nothing hotlinked, including the card image.
- **Place each image right after the paragraph it illustrates.**
- **Source frames from the video**, unless the webcam covers the content, the numbers no longer match what you quote, or the video never shows that view. Then screenshot the live product in the same theme.
- **No backdrop, no webcam.** Crop to the app window.
- **The screenshot must show the claim above it.** If the sentence says "three years" and the frame says "1.3 yrs", find another frame or change the sentence.
- Descriptive `alt` text on every image.
- **Prefer the live result as the closing visual** when the demo fills a real page.

```bash
# 1. Find the moment: a timestamped contact sheet (or grep transcript.chunks.json for the sentence)
ffmpeg -y -i video.mp4 -vf "fps=1/12,scale=480:-1,drawtext=text='%{pts\:hms}':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=5x7" -frames:v 1 contact.jpg

# 2. Full-res frame at that time
ffmpeg -y -ss <seconds> -i video.mp4 -frames:v 1 -q:v 2 frame.jpg

# 3. Crop to the window and encode as webp (needs Pillow: uv run --with pillow python ...)
scripts/crop-window.py frame.jpg <name>.webp            # backdrop sampled from the corner
scripts/crop-window.py frame.jpg <name>.webp --bg 255,110,30
# Full-screen frame with a webcam overlay: crop by hand
ffmpeg -y -i frame.jpg -vf "crop=1510:1080:0:0" -c:v libwebp -quality 85 <name>.webp

# Card image from the YouTube thumbnail
curl -sL "https://i.ytimg.com/vi/<id>/maxresdefault.jpg" -o cover.jpg
ffmpeg -y -i cover.jpg -c:v libwebp -quality 85 <slug>.webp
```

Look at every crop before committing it: a sliver of webcam or backdrop often survives on one edge.

## Code blocks, never code screenshots

- **Transcribe code from the screen into a fenced block.** Copyable, accessible, searchable.
- **Label multi-line snippets with their source file** as a first-line comment (`// script.js`, `# setup.sh`), then a blank line.
- **Inline the interesting part, link the rest** as a gist or repo link. If prose names a function that isn't inlined, link it to the line.
- **Every snippet runs as copied**: every variable is declared in it or an earlier one.

---

## Voice and style

| Rule | Detail |
|------|--------|
| Plain and direct | Second person, active voice, contractions fine. No rhetorical questions in body text; questions belong in headings. |
| Short sentences | 12-15 words on average, 25 at most. One idea per sentence. |
| Short paragraphs | 1-3 sentences, 60 words max. |
| Answer first | The first sentence of every paragraph carries its point. No paragraph opens with "Now", "Next", "Then", "This", "That" or "Here": those depend on sequence, and sections must not. |
| Name entities | "Tool X's `/search` endpoint returns", not "it returns". An answer engine quotes one paragraph with nothing around it. |
| Original numbers | At least one measurement from the demo (tokens, seconds, pages, cost, lines of config), in a capsule and a table, never the TL;DR. Never invent or round. Say what produced it. |
| Be specific | Real env var names, ports, defaults. "Returns markdown in one call", not "easy extraction". |
| Sentence case headings | Body headings in sentence case; the `title` in Title Case. |
| Bold key nouns | Concepts and parameters on first mention in a section. Never whole sentences. |
| No em dashes | Comma, colon or period instead. |
| Inline lists | No colon before a list written into the sentence. A counted list ("three steps") is numbered. |
| No AI patterns | No "not just X, but Y", "In today's landscape", "Furthermore", "It's worth noting", "In conclusion", "cutting-edge". |
| Explain the code | A paragraph after every non-trivial code block. |
| Explicit optionality | If something is optional, say so, say why, and link the alternative. |
| Link what you name | Every third-party product gets a link on first mention, to the URL it settles on. |
| Interlink | 5-10 internal links with descriptive anchor text, and at least one inbound link added to an older related post in the same change, so the new post isn't orphaned. |
| Never point at the video | No "in the video", "as shown above". Each section stands alone. |

---

## Retrofitting an older post

In this order: pick the target query and check the title, slug, description and first sentence against it; rewrite every `##` as a question or "How to"; add an answer capsule under each; reorder by question rather than timeline; add the missing tables and original numbers; define undefined terms; run the checklist. Keep the original date and note the revision in the PR. One post per PR.

---

## Worked examples: what gets missed

### 1. Define before use: the compound term

Defining a "cache read" (a line item) does not define "cache-heavy work" (a workload). The check feels satisfied, so it gets skipped.

```
Before: Model B is cheaper than Model A only for cache-heavy work.
After:  Model B is cheaper than Model A only for cache-heavy work, meaning
        long sessions that re-read the same context over and over.
```

It is worst when the undefined term is the answer. Terms that feel like common vocabulary ("token") are the ones that slip.

### 2. A readability grade won't find hard prose

Flesch-Kincaid sees word and sentence length, not abstraction. Nouns standing in for actions are what make prose hard.

```
Before: the build cost decomposition is arithmetic on reported usage fields
        that reconciles with the invoice
After:  the build costs are not an estimate: we added up the token counts
        the API reported, and the totals matched the bill

Before: Variance is the same size as the effect being measured.
After:  The gap between runs is as wide as the difference we are measuring.
```

Hunt for nominalisations. Keep the technical nouns; dropping them makes the post vaguer, not clearer.

### 3. Bold the findings, not every number

A data-heavy post can carry 200 figures. Bold the 8-12 that are the argument, first mention only. Test: if the reader remembered only the bold text, would they have the argument?

### 4. Cut a section whose headline outruns its evidence

A caveat in an italic note doesn't travel; readers and answer engines quote the headline. A result resting on one task and one run gets cut, not caveated. When you cut a section, remove its FAQ too, and re-ground anything that leaned on it. Grep your research notes for retractions before quoting any figure.

### 5. Give each answer layer its own job

| Layer | Job |
|---|---|
| TL;DR | The topic's specifics from published sources, none of your test results |
| Opening paragraph | The conflict or the stakes, not the verdict |
| Answer capsule | The verdict, self-contained, with the numbers |
| First table | The proof |

Otherwise the same fact gets told four times in 200 words.

### 6. A table often beats the screenshot

A pricing-page screenshot is illegible at blog width. A four-row table is readable, defines the terms and shows the change. Keep screenshots for UI and results. Delete images you stop using.

### 7. Link by the real URL, not the filename

A post's URL slug often differs from its filename, so finding the file proves nothing. Copying another post's link doesn't help either; it may be dead too. Read the slug, then curl every URL.

### 8. Every heading names an entity

```
Before: ## How reliable are these numbers?
        ## How was this tested?
        ## When should you use something else?
After:  ## How we tested Model A and Model B
        ## When should you use Model B instead of Model A?
```

Nobody searches "these numbers". Check it with a grep:

```bash
grep '^## ' <post> | grep -viE '<product|model names>'
```

Anything printed gets renamed or cut. A section about your confidence rather than the subject usually goes.

### 9. Match the question word to the answer

"Should you use X or Y?" promises a pick; a section that answers "it depends" needs "When should you use X instead of Y?". A name takes "which/should", a condition "when", a figure "how much", a mechanism "why/what". Give the leftover shape to an FAQ.

---

## Checklist

- [ ] Target query in the title, slug, description, first sentence and two headings; query and sub-questions in the PR description.
- [ ] TL;DR first: about 3 bullets with bold claims and published facts, no demo results; then the video.
- [ ] Opening framed around what the reader wants; demo app in one paragraph; "build your own" last.
- [ ] Every `##` is a question or "How to", sentence case, names a product, and its question word fits the answer.
- [ ] Every `##` opens with a 20-75 word capsule with no code; no paragraph opens with "Now", "Next", "Then", "This", "That" or "Here".
- [ ] Every term defined before first use, compound terms included.
- [ ] At least one table, one per comparison, with a "Use it when" row; at least one original number in a capsule and a table.
- [ ] Every number re-checked against live data; no dated "as of" lines.
- [ ] Install and import lines match current docs; every snippet runs as copied.
- [ ] 5-10 FAQs phrased as real queries, answers opening with the subject, not duplicating body text.
- [ ] 5-10 internal links plus one inbound link; every third-party product linked on first mention; every URL a 200.
- [ ] Every image `.webp`, committed, under its paragraph, showing the claim, no backdrop or webcam left.
- [ ] Bold only concepts and the figures that carry the argument; no em dashes; sentences 12-15 words on average.
- [ ] No section about the article itself; every section a reader would miss, nothing else.
- [ ] The site's checks pass and the rendered page has been looked at, not just curled.
- [ ] A fresh subagent reviewed it against this checklist and the sources.
