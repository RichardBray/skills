# Lessons from writing scripts with the user

What the user has corrected or approved while writing scripts. Read this before drafting, and add to it at the end of every script session (see "Updating this skill" in SKILL.md). Newest videos at the bottom of each section; the video slug in brackets says where a lesson came from.

## Working with the user

- **Show line edits as before and after, then wait.** For any change to lines already in the script, quote the current lines and the replacement, grouped by section, and apply them only after the user says yes. A blanket "looks good, update it" covers everything shown so far. [adfinder]
- **A line that is just "..." is a gap for you to fill**, not a pause. The user leaves "another company..." or "so..." where they want a line written. Fill it with something concrete (a real company, a real number) and change the `[show ...]` cue next to it if it no longer matches. [adfinder]
- **Ask once, then commit to an angle.** When offering intro options, give two or three short ones (A, B, C) and let the user pick or merge them. Then write the rest of the script in the picked style without asking again. [adfinder]
- **Say how long the script runs and what to cut first** whenever it goes over 6 minutes, naming the section to drop. [adfinder]
- **When the user marks a line as theirs ("don't change the intro up to this line"), keep everything up to it word for word** and edit only what comes after. Leave their placeholders ("about x percent cheaper") alone and offer to fill them separately. [deepseek-flash-claude-code]
- **If a result needs a long explanation, the user would rather cut it from the video.** Opus + Firecrawl local was the most accurate and fastest setup but cost 4x more for a reason that took a paragraph to explain, so it went. Keep cut results in Notes with the reason, in case a viewer asks. [deepseek-flash-claude-code]

## Hooks and intros

- **Name the big, familiar companies in line 1.** "meta, google and tiktok all have the same problem" beat "this is X" and "if you want to find ads you'd have to go to multiple places". Familiar names, then the shared problem. [adfinder]
- **Line 2 states the problem plainly**, then the intro shows the thing working on a real example with a real number ("hellofresh, who've had the same google ad running for three years"). [adfinder]
- **The last line of the Intro has to promise what Exp delivers.** If the Intro ends "let me show you where the data comes from, and how to build your own", Exp must open by naming that data source. [adfinder]
- **A bigger-picture thesis beats a "what changes for you" news opener.** The user rewrote a deals-recap intro into "ai companies aren't just selling you the models anymore, they're buying the tools around them / so I'm going to explain exactly what their end goal is". [openai-meta-coding-tools]
- **Never rewrite lines the user wrote themselves, even when they promise more than the body delivers.** A curiosity promise at the end of the intro ("exactly what their end goal is") is worth keeping; fix the body so it pays off, and only suggest intro changes as before/after. I swapped the user's ending for a flatter "what each deal means for you" and they had me put theirs back. [openai-meta-coding-tools]
- **Size claims must be true of what you'll show.** "Under 60 lines of code" applies to the tutorial server, not the full app; say "the core of it". Check with `wc -l` before writing the number. [adfinder]
- **Lead with the biggest known number even if it's old news, then say it's not new and pivot to what is.** The user picked "anthropic cut over 80% of claude code's system prompt" over "anthropic just tested what happens when you load claude up with rules", then "now deleting rules isn't new / but this time anthropic have the figures to back it up". [anthropic-delete-rules]
- **Don't make a known practice the "but wait" question.** "does deleting rules actually help?" was rejected because people already know it does. Ask the practical next question instead ("so which rules should you actually delete"). [anthropic-delete-rules]
- **For research or blog-post videos, the intro promises "the N things from their research everyone should use" and that I ran each one for real.** Then the honest surprise result is teased ("one result really surprised me") and paid off in the Outro. [anthropic-delete-rules]
- **Keep intros to about 10 spoken lines:** the hook (3-5 lines), then "but wait, [the doubt a viewer would have]", then "well i'm going to go through [A] / then [B] / and [C]", where A, B and C are the sections that follow. Results, scoreboards and cost bars belong in the body, not the intro. I wrote a 40-line intro with all of round 1's results in it and the user asked for it much shorter, matching microsoft-freehand, rscode-10k-rewrite and best-open-source-scraping-libraries. [deepseek-flash-claude-code]
- **For "is the new model as good as it claims" videos, the "but wait" is the hype question:** "a model this cheap beating opus sounds too good to be true / so is it actually as good as opus, or just good at benchmarks". Pay it off near the end of the tests with a short "so is it benchmaxxed" verdict built on the video's own fresh tests. [deepseek-flash-claude-code]

## Exp

- **The first line of Exp names the product.** Don't open with "one single api…" and leave the viewer to guess which one. [adfinder]
- **For "why build your own" videos, the thesis is focus:** a general agent with search, scrape and hundreds of Alexandria providers has to choose every time, whereas your own app calls only the providers you picked. The "things to consider" lines should argue for whatever the video actually builds (an app or an MCP server, not both). [adfinder]
- **Show a claim about agent behaviour on camera instead of asserting it**, and give a fallback line in case the recording doesn't show it ("it works, but that's a lot of tools to choose from"). [adfinder]
- **A view count does not mean the video uses the product.** Check the video before citing it as an example. "I Challenged Claude To Build A Profitable Service Business In 15 Minutes" is Claude writing a plan, then the creator running the business by hand. It is not Claude for Small Business. [claude-small-business]
- **If the user says a product isn't worth mentioning, cut it everywhere.** Titles, thumb, Exp, a later callback, and sources. Don't leave the frame hiding in a line about QuickBooks or HubSpot. [claude-small-business]
- **Name the real Alexandria skill on each step.** Read the skill file first. If none fits, say so and name the closest, including the part it does not cover. Don't leave a step as "the maps provider" when a skill exists, and don't pretend a US skill checked Companies House. [claude-small-business]
- **When the user says the script is fluffy, cut the asides.** Keep the step, the skill, the limit, and the result. Usage stats and provider counts can sit in Sources until they're needed on camera. [claude-small-business]
- **A site prompt names the real build path.** Higgsfield: stills before the builder, behaviour rather than a section list, `--type website --template scroll-scrub`. Firecrawl: `scrape --format branding,images` plus a full-page screenshot. Alexandria has no design-system skill, so the prompt says the facts come from the skills already run and forbids invented specs. [claude-small-business]
- **Exp can open with the question the intro promised** ("but first, how was deepseek able to improve so much in such a short amount of time"), then name the product in the next line and answer in numbered beats ("first, the design / second, ... / third, the hardware"). [deepseek-flash-claude-code]
- **Technical detail only where it explains something the viewer cares about**, like the price or a headline claim (active parameters and KV cache for "why so cheap", the chips for the Nvidia angle). Leave the rest of the architecture out, and say in the note which lines to cut first if it runs long. [deepseek-flash-claude-code]

## Structure of build videos

- **One build per video.** If a second build exists (an MCP server alongside the app), give it one teaser line in the Outro ("that's the next video") and decide later from how the video does. [adfinder]
- **Order: Intro, Exp, Build your own, Demo, Outro.** The build comes first and the finished app is the payoff. Keep the Demo on the UI: what to click, with numbered `### 1.` beats. [adfinder]
- **Every demo in the script needs a real, runnable demo behind it**: an app, a tutorial branch, or an exact prompt. Map each `### n.` beat to what the user will run, and list how to run it in the Notes so they can go through the demos before recording. [adfinder]
- **The Demo shows only what the Intro hasn't.** If the Intro already showed a feature on a real example, cut that beat from the Demo. Keep two or three new beats, so the weight stays on the explanation and the build. [adfinder]
- **Say what a run costs** whenever viewers will spend their own credits following along: one line with the number, plus how the finished app avoids paying it twice (caching). [adfinder]
- **Write the build section from the real repo.** Read every tutorial branch before writing: what each one adds, the exact calls and options, line counts. Each branch becomes a numbered step with `[checkout <branch>, highlight ...]` cues and a `[results]` placeholder for the run. [adfinder]

- **Key-things videos: 3 key things, each with the source's number then my own run as proof.** Only pick things a real run proves; the rest go in one quick line in Exp with the source's numbers, and "run it yourself and test before and after" closes the Outro instead of being a 4th point. [anthropic-delete-rules]
- **The Outro can widen the idea instead of recapping it:** "swap those providers out and it's a different app", with three or four categories from the provider catalogue. [adfinder]
- **Tutorial code is for reading:** clear names over comments, explicit steps over clever ones, and each branch only adds to the last. Longer code is fine, but update any line count the script quotes. [adfinder]

- **Benchmark and comparison videos: Intro, Exp, Tests, Demo, Outro.** Tests run from the first, easiest round to the hardest, then any tool comparison, then the verdict. Put every result in one table in Notes ("All test results") so nothing on camera lacks a source. Scope every claim to what was tested: "on this bug", "the cheapest setup i tested, on this task". [deepseek-flash-claude-code]

## Voice

- **Punchy:** cut connecting phrases ("so...", "which is already really impressive", "let's go through exactly how I built it"). One idea per line, and lines short enough to say in one breath. [adfinder]
- **Titles pitch the build when the video is a build** ("I Built My Own Ad Spy Tool With Firecrawl"), not the feature list. [adfinder]

## Notes section

- **Add "Recording the build" and "Recording the demo" blocks** for anything the user demos: how to run it, which examples are cached or free, per-demo gotchas (missing data for a brand, things that are slow the first time), what to re-check on the day, and the settings to record at (light mode, window width). [adfinder]
- **Check caches before claiming something is instant.** Look before writing "it's cached" (for example, list the KV keys). [adfinder]
- **Optional "Build time" block** from session timestamps, worded so it stays accurate ("about two hours to the first working version", not "under an hour"). [adfinder]
- **Avoid list:** claims the product can't back up (TikTok ads when it shows TikTok creator posts, leads or sales from ads), naming the AI model when the product doesn't show it, and brands that have no data for a given demo. [adfinder]

## Shorts and list videos

- **"Best plugins" lists: rank from real install or popularity data, then make room for Firecrawl.** Use the `claude-com` Alexandria provider (`product-website/list_marketplace`, `kind` plugins or connectors, `sort` popular). Never say Firecrawl is "most popular" when it isn't. Say "best", or use a true angle like trending. [best-claude-plugins-2026]
- **"General Claude plugins" means connectors.** Most of the 727 Claude plugins are for Claude Code. What everyday users install is connectors (Drive, Gmail, Calendar, Canva, Notion). For a general audience, call them plugins on camera and explain in Notes. [top-3-claude-plugins]
- **A Short that worked is the template: mirror it.** The user wanted the 3-plugin version shaped like the ChatGPT plugins Short (mNZNuZobSp0, 59.6k views): one-line hook, Firecrawl at #1 with named real providers, two everyday apps each with a caveat, then "comment fire" and "did i miss any?". Check older Shorts so the picks don't repeat (claude-connectors already used Gmail, Slack and Notion). [top-3-claude-plugins]
- **Prefer well-known names over niche workflow tools in list Shorts.** The user swapped Ralph Loop for GitHub. [best-claude-plugins-2026]
- **Only name Alexandria providers from the public providers page** (alexandria.firecrawl.dev/providers, 502 on dec 9 2026), and quote that count, not the internal catalogue (1,080). The user rejected Zillow and Amazon as "not official". Neither is on the public page. [top-3-claude-plugins]
- **Don't reuse picks from an earlier video just because it worked.** The user caught Canva carried over from the ChatGPT Short. Take new picks from the live ranking instead. [top-3-claude-plugins]
