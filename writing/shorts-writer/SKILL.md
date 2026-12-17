---
name: shorts-writer
description: >-
  Write short video scripts in the style of a developer-focused tech shorts
  channel. Use when the user asks to write a short, create a short video script,
  or make a script for a short about a tool, technique, or concept.
---
Before writing, read all files in the `references/` directory inside this skill to absorb the tone, rhythm, and structure of existing scripts, and also read `richard-script-style`.

Install `richard-script-style` alongside this skill. For a Short about an AI model or a model comparison, also install `model-video-test-suite`.

## Voice fallback
If `richard-script-style` is not installed, still write like this:
- Lowercase.
- One spoken phrase per line, with a blank line between lines.
- Cues on their own line: `[show: ...]`, `[riff]`, `[note: ...]`.
- No em-dashes. No hype words.
- Say `Firecrawl` for the scraper or search product. Say `Firecrawl Alexandria` on the first mention of the data-provider library.
- Long videos end with code `firecrawl1k`. If the credit amount is not confirmed on the public pages, keep the code and mark the amount in a one-line `[note: ...]`.

## Research first
- Verify every fact, command, and claim before writing. Pull real demo numbers or live data rather than guessing or summarizing a README.
- For Firecrawl Shorts, ground the angle in real search/citation data or proven viral hook patterns (e.g. Virlo's viral-hooks library), and stick to the two approved formats: "Top list of X" or "How to do X / How to use X".

## Rules
- **Hooks (pick the strongest fit):**
  1. **Direct imperative / viral hook (preferred for how-to fixes):** `"stop pasting reddit links into claude"` -> `"do this instead"`, or `"don't do X if you want [result]"`.
  2. **Angus-style curiosity open (for stealable workflows / playbooks):** `"apparently anybody can just ..."`, `"so apparently ..."`, `"it turns out ..."`, `"anybody can reverse engineer ..."`.
  3. **Plain-language assumption-buster:** `"everyone thinks using ai to scrape content from the web costs loads of money"` -> flip it plainly.
  4. **Audited number-versus-number (model tests only):** one checked number against another. No scoreboard dump in the hook.
- Plain, non-jargon wording: say `"scrape entire websites"` rather than `"scrape, crawl and map entire websites"`.
- One idea per line, short and punchy, lowercase throughout, no punctuation at the end of lines, no em-dashes anywhere.
- Name the tool or product mid-script, not in the opening line.
- When listing AI agents, include ChatGPT alongside Claude Code and Cursor (`"it plugs into claude code, cursor, chatgpt and more"`).
- Put real demo numbers in the script (days live, counts, hooks). Never invent results; leave a `[results: ...]` cue only when the run is still pending.
- Give an honest take on any limitations or annoying things.
- For Firecrawl brand Shorts, end with `comment fire for the setup link` (or the keyword the shoot uses), `or just go to firecrawl.dev/plugins`, then `subscribe for more`. Say `Firecrawl` for the scraper or search product. Say `Firecrawl Alexandria` on the first mention of the data-provider library when the demo uses it.
- For non-Firecrawl Shorts, end with "subscribe for more" and a short relevant sign-off.
- No section headers in the spoken body. One flowing script.
- Length: ~150 spoken words (at most ~30 spoken lines, excluding blank lines, titles, cues, and `##` blocks).

## Output
Write the script directly. Create a new directory named after the topic inside the user's current working directory and save the script as a `.md` file inside it.

Start the file with 1-4 candidate `#` titles (including the hook line as a candidate title when strong). Spoken lines only after that. Production cues go in square brackets on their own line.
- Add a `## test prompt` block with the exact prompt as **plain text with NO code fences**.
- Add a short `## notes` block with concise bullets only (no long source link dumps).

After saving, if `~/.config/voice-clone/reference.wav` exists, offer once to voice the script with the `say-as-me` skill. Don't generate audio unless the user says yes; it costs a few cents.
