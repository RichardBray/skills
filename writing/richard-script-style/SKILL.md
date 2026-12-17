---
name: richard-script-style
description: >-
  Use this when drafting or editing a YouTube video script (long or Short) so it
  reads in Richard's own voice and format.
---
# Writing a script like Richard


## Research first (mandatory)
- Never draft from a README or press summary alone. Before writing (and after drafting if any beat feels thin), run deep research (or have Rex run research and hands-on tests on Richard's Mac) and save `research.md` beside `script.md`.
- Cover: who built it and their other projects, how it works under the hood, real numbers from primary sources or hands-on Mac tests (with self-correction caveats), honest limitations found by testing, and real HN/X reaction.
- Only speak numbers you verified. Attach a `[note: ...]` source to measured claims.


## Format
- File `script.md`. Start with 1-4 candidate titles as `# H1` lines.
- Sections as `##`:
  - How-to / feature videos: `Intro`, `Exp` (context), then practical sections (`Setup`, `Demo 1`, `Demo 2`).
  - Hands-on test / news-review videos: `Intro`, `How it was built` (creator + architecture), `Look and feel` (first-person setup + disclaimer), `Performance` (real benchmark numbers + caveats), `Features` (honest limits + verdict + HN/X tension), `Outro`.
- One spoken phrase per line, blank line between lines. Lowercase, conversational, little punctuation. One breath per line.
- Lots of visual cues in square brackets on their own line: `[show: ...]` after most beats, `[results: ...]`, `[riff]` where he'll ad-lib, `[note: ...]`.
- Keep source notes concise; no giant link dumps inside the script.
- In long scripts, commands/config can use backticks or fenced blocks. In Shorts, put `## test prompt` as plain text with NO code fences.


## Hook (first 6-12 lines)
- **How-to / feature videos:** lead with the viewer benefit as "you can now ...", said plainly ("you can now scrape entire websites / right on your own machine, for free, with no api key"), then a "but wait" question, then a roadmap ("well I'm going to go through ...").
- **News / hands-on test videos:** lead with a punchy opinion or story hook ("vibe coding is getting a bit out of hand / because someone has rebuilt the whole of vs code / in rust"), add a short personal tangent or credibility line ("I know someone doing the exact same thing with..."), then the side-by-side test roadmap ("i tested both side by side in detail... if you still write code by hand, this one is for you").
- Frame the video as helping the viewer decide or do something. No fake hype or skeptic clickbait.


## Context and hands-on testing
- **How it was built / Exp:** explain who built it, their other work, and what's different architecturally ("but first what is X / well it's ..."). Drop launch dates and "X weeks old" lines.
- **First-person framing:** include honest personal disclaimers ("full disclaimer I'm not a vscode user / I mainly use nvim", "downloaded the darwin arm64 version on my m5 macbook").
- **Side-by-side testing and self-correction:** when testing performance, run real benchmarks on his Mac and self-correct where the headline number misleads ("that's at startup, once you open a real repo the gap shrinks to...").
- **Demos:** either prompts typed into an agent (Claude Code first) or real side-by-side testing. Leave `[results: ...]` cues when a run is pending; never invent results or invented demos.
- **Honest limits and verdict:** spell out what's actually broken or missing (e.g. missing extensions, manual setup steps), give a clear verdict ("close, but not a replacement"), and tie in the sharpest HN/X debate or irony.


## Ending / CTA
- End on the Firecrawl Alexandria pitch, always saying "Firecrawl Alexandria" on first mention, sold on breadth with concrete examples ("over 1,300 providers" as of Dec 2026; check `alexandria.firecrawl.dev/tools` for live count).
- When pointing to something built with it, use a real tool Richard actually built (e.g. adfinder), not a made-up demo.
- Give the sign-up and exclusive code (`firecrawl1k` for 1,000 extra credits on long videos), then a closing thought or "check out the next video".
- Skip "hit like", "tell me in the comments", "i'm no expert" and long recaps.


## Shorts
- ~150 spoken words (~20-30 lines), no section headers in the spoken body.
- **Hooks:** prefer direct imperative viral hooks ("stop pasting reddit links into claude" -> "do this instead") or plain-language assumption-busters ("everyone thinks using ai to scrape content from the web costs loads of money").
- Keep wording plain and non-jargon ("scrape entire websites", not "scrape, crawl and map"). Name ChatGPT alongside Claude Code and Cursor when listing agents.
- Put `## test prompt` as plain text with NO code fences.
- Keep `## notes` to short bullets (no long source link dumps).
- Shorts CTA: "subscribe for more" or "comment FIRE to get the full prompt".


## Length
- Long (5-7 min videos): ~750-900 spoken words (he riffs, so finished videos run ~5:30-7:30; do not cap scripts at ~450 words).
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


## Sources
Based on Richard's own scripts under `~/client-videos/firecrawl/` and his Dec 9, 2026 (Firecrawl Local) and Dec 15-16, 2026 (RSCode `script-v2.md`, Reddit Short, Firecrawl Local Short) local edits. Where earlier scripts disagree, the Dec 15-16 edits win.
