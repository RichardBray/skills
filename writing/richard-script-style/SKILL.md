---
name: richard-script-style
description: >-
  Use this when drafting or editing a YouTube video script (long or Short) so it
  reads in Richard's own voice and format.
---
# Writing a script like Richard


## Research first (mandatory)
- Never draft from a README or press summary alone. Before writing (and after drafting if any beat feels thin), run deep research (or have Rex run research and hands-on tests on Richard's Mac) and save `research.md` beside `script.md`.
- Also save `claims.md` beside `script.md` and `research.md`. Every spoken claim gets the exact source quote and a "what you cannot say" line.
- Cover: who built it and their other projects, how it works under the hood, real numbers from primary sources or hands-on Mac tests (with self-correction caveats), honest limitations found by testing, and real HN/X reaction.
- Only speak numbers you verified. Attach a `[note: ...]` source to measured claims. Keep those source notes inside `script.md` to one-liners. No multi-page notes dumps inside `script.md`.


## Format
- File `script.md`. Start with 1-4 candidate titles as `# H1` lines.
- Sections as `##`. These headings govern the script. `longs-5min-writer` budgets words under the same headings and does not rename them.
  - How-to / feature videos: `Intro`, `Exp` (context), then practical sections (`Setup`, `Demo 1`, `Demo 2`).
  - Hands-on test / review (RSCode): `Intro`, `How it was built` (creator + architecture), `Look and feel` (first-person setup + disclaimer), `Performance` (real benchmark numbers + caveats), `Features` (honest limits + verdict + HN/X tension), `Outro`.
  - News + agent demo (Sabotage / Alexandria): `Intro`, `Exp`, `Demo`, `Outro`.
  - Model / benchmark test videos: `Intro` (100-120 words, no results), `Exp` (~240 words: three "what changed" beats, each with a `[show:]` of the primary source), `Tests` (~430 words, max 2-3 test stories), `Demo` (~180 words, results-first tie-in), `Outro`.
- One spoken phrase per line, blank line between lines. Lowercase, conversational, little punctuation. One breath per line.
- Lots of visual cues in square brackets on their own line: `[show: ...]` after most beats, `[results: ...]`, `[riff]` where he'll ad-lib, `[note: ...]`.
- Keep source notes concise; no giant link dumps inside the script.
- In long scripts, commands/config can use backticks or fenced blocks. In Shorts, put `## test prompt` as plain text with NO code fences.


## Hook (first 6-12 lines)
- **How-to / feature videos:** lead with the viewer benefit, said plainly, then a "but wait" question, then a roadmap ("well I'm going to go through ..."). Open with "you can now ..." only when the thing is genuinely new. Check that first ("you can now scrape entire websites / right on your own machine, for free, with no api key").
- **News / hands-on test videos:** lead with a punchy opinion or story hook ("vibe coding is getting a bit out of hand / because someone has rebuilt the whole of vs code / in rust"), add a short personal tangent or credibility line ("I know someone doing the exact same thing with..."), then the side-by-side test roadmap ("i tested both side by side in detail... if you still write code by hand, this one is for you").
- **Model / benchmark test videos:** `<lab> just dropped a model that can apparently <beat X> at <Y>`, then the model name, whether the weights are open and the licence, and the price. Then "people have already used it to do some really cool things", the accusation ("but a lot of people have accused it of benchmaxing"), "so I ran a bunch of tests", and a teaser for the trick. Never put scoreboard results in the intro.
- Frame the video as helping the viewer decide or do something. No fake hype or skeptic clickbait.


## Context, tests and demos
- **How it was built / Exp:** explain who built it, their other work, and what's different architecturally ("but first what is X / well it's ..."). Drop launch dates and "X weeks old" lines.
- **First-person framing:** include honest personal disclaimers ("full disclaimer I'm not a vscode user / I mainly use nvim", "downloaded the darwin arm64 version on my m5 macbook").
- **Side-by-side testing and self-correction:** when testing performance, run real benchmarks on his Mac and self-correct where the headline number misleads ("that's at startup, once you open a real repo the gap shrinks to...").
- **Demos:** either prompts typed into an agent (Claude Code first) or real side-by-side testing. Leave `[results: ...]` cues when a run is pending; never invent results or invented demos.
- **Spoken tests:** the spoken body gets at most 2-3 test stories. Each follows setup, then the scoreboard, then the cost bars, then an honest twist. Say numbers plainly aloud ("4 cents", "2 dollars 62").
- **Visual tests:** games, 3D scenes, and websites get a short `[riff]` slot with a `[show: ...]` grid so he talks live instead of reading numbers. Extra tests become "I ran a few other tests" plus a link.
- **Honest "not as good as" beat:** every model video includes at least one, taken from the data (steps, tokens, time, or code cleanliness: "cheaper, not smarter", "one run, an example not an average"). Never say "beats" or "free" without the caveat.
- **Results-first demos:** when an audited benchmark or web test already exists, lead with the scoreboard plus one sentence on why, and name whose audit or harness it came from. Do not script a live prompt walkthrough with `[results: ...]` stubs for a bench that is already done. When Richard still has to run his own Firecrawl or Mac comparison, leave `[results: TBD]` or `[results: UNRUN]` only on those unrun Mac arms.
- **Honest limits and verdict:** spell out what's actually broken or missing (e.g. missing extensions, manual setup steps), give a clear verdict ("close, but not a replacement"), and tie in the sharpest HN/X debate or irony.


## Editing alongside Richard
- Re-read and diff `script.md` before editing so you never overwrite lines he typed.
- If he is actively editing, write suggestions to `script.suggested.md`.
- On "ignore the typos", leave typos alone unless he asks for a typo-only pass. A typo-only pass never rewords.


## Ending / CTA
- Say `Firecrawl` when talking about Firecrawl the scraper or search product. Say `Firecrawl Alexandria` on the first mention of the data-provider library, so an intro about scraping does not call the scraper Alexandria.
- End on the Firecrawl Alexandria pitch, sold on breadth. Check `alexandria.firecrawl.dev/tools` live on the day of drafting, speak that live tools-page count, and put any disagreeing index figure in a `[note: ...]`. Do not repeat a hardcoded provider count.
- When pointing to something built with it, use a real tool Richard actually built (e.g. adfinder), not a made-up demo.
- Give the sign-up and code `firecrawl1k` (1,000 extra credits on long videos), then a closing thought or "check out the next video". If the code is missing from the public pricing or plugins pages, or sources disagree on the credit count, keep `firecrawl1k` in the script and mark the credit amount in a one-line `[note: ...]` to recheck before recording. Do not invent another amount, and do not put hedge-y wording in the spoken lines.
- Never drop the outro during a rewrite. Always verify `script.md` ends cleanly with Firecrawl Alexandria, `firecrawl1k`, and a next-video line.
- Skip "hit like", "tell me in the comments", "i'm no expert" and long recaps.


## Shorts
- ~150 spoken words (~20-30 lines), no section headers in the spoken body.
- **Hooks:** prefer direct imperative viral hooks ("stop pasting reddit links into claude" -> "do this instead") or plain-language assumption-busters ("everyone thinks using ai to scrape content from the web costs loads of money"). A model test may use one audited number-versus-number hook.
- Keep wording plain and non-jargon ("scrape entire websites", not "scrape, crawl and map"). Name ChatGPT alongside Claude Code and Cursor when listing agents.
- Put `## test prompt` as plain text with NO code fences.
- Keep `## notes` to short bullets (no long source link dumps).
- Shorts CTA: "subscribe for more" or "comment FIRE to get the full prompt".


## Length
- Long (5-7 min videos): target ~850 spoken words, inside a 750-900 budget (he riffs, so finished videos run ~5:30-7:30; do not cap scripts at ~450 words).
- Short: ~150 spoken words (~20-30 spoken lines).


## Voice
- First person and direct "you". Chatty linking words: "so", "well", "but first", "now I know", "full disclaimer", "anyway once you've done that".
- Confident, not hedgy: state verified facts once, plainly. No em-dashes anywhere. No hype words. Honest about cost and limits.


## Real examples (his typos kept; don't copy typos)
- rscode (Dec 15 edit): "vibe coding is getting a bit out of hand / because someone has rebuilt the whole of vs code / in rust"
- rscode (Dec 15 edit): "full disclaimer I'm not a vscode user / I mainly use nvim"
- reddit short (Dec 16 edit): "stop pasting reddit links into claude / ... / do this instead"
- firecrawl-local short (Dec 16 edit): "everyone thinks using ai to scrape content from the web costs loads of money"
- firecrawl-local (Dec 9 edit): "but first what is firecrawl local / well it's a single rust binary ..."
- trading-bot short: "so did that make me rich / no / but i didn't lose money which is a start"
- deepseek (Dec 17 edit): "deepseek just dropped a model that can apparently beat claude opus at coding"
- deepseek (Dec 17 edit): "but a lot of people have accused it of benchmaxing / so I ran a bunch of tests"
- deepseek (Dec 17 edit): "not exactly similar... it seems to take the longer way round... cheaper, not smarter"


## Sources
Based on Richard's own scripts under `~/client-videos/firecrawl/` and his Dec 9, 2026 (Firecrawl Local), Dec 15-16, 2026 (RSCode `script-v2.md`, Reddit Short, Firecrawl Local Short), and Dec 17, 2026 (DeepSeek `script.md`) local edits. Where earlier scripts disagree, the newest of these edits wins. Dec 17 DeepSeek `script.md` wins over the Dec 15-16 edits.
