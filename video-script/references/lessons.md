# Lessons from writing scripts with the user

What the user has corrected or approved while writing scripts. Read this before drafting, and add to it at the end of every script session (see "Updating this skill" in SKILL.md). Newest videos at the bottom of each section; the video slug in brackets says where a lesson came from.

## Working with the user

- **Show line edits as before and after, then wait.** For any change to lines already in the script, quote the current lines and the replacement, grouped by section, and apply them only after the user says yes. A blanket "looks good, update it" covers everything shown so far. [adfinder]
- **A line that is just "..." is a gap for you to fill**, not a pause. The user leaves "another company..." or "so..." where they want a line written. Fill it with something concrete (a real company, a real number) and change the `[show ...]` cue next to it if it no longer matches. [adfinder]
- **Ask once, then commit to an angle.** When offering intro options, give two or three short ones (A, B, C) and let the user pick or merge them. Then write the rest of the script in the picked style without asking again. [adfinder]
- **Say how long the script runs and what to cut first** whenever it goes over 6 minutes, naming the section to drop. [adfinder]

## Hooks and intros

- **Name the big, familiar companies in line 1.** "meta, google and tiktok all have the same problem" beat "this is X" and "if you want to find ads you'd have to go to multiple places". Familiar names, then the shared problem. [adfinder]
- **Line 2 states the problem plainly**, then the intro shows the thing working on a real example with a real number ("hellofresh, who've had the same google ad running for three years"). [adfinder]
- **The last line of the Intro has to promise what Exp delivers.** If the Intro ends "let me show you where the data comes from, and how to build your own", Exp must open by naming that data source. [adfinder]
- **A bigger-picture thesis beats a "what changes for you" news opener.** The user rewrote a deals-recap intro into "ai companies aren't just selling you the models anymore, they're buying the tools around them / so I'm going to explain exactly what their end goal is". [openai-meta-coding-tools]
- **Never rewrite lines the user wrote themselves, even when they promise more than the body delivers.** A curiosity promise at the end of the intro ("exactly what their end goal is") is worth keeping; fix the body so it pays off, and only suggest intro changes as before/after. I swapped the user's ending for a flatter "what each deal means for you" and they had me put theirs back. [openai-meta-coding-tools]
- **Size claims must be true of what you'll show.** "Under 60 lines of code" applies to the tutorial server, not the full app; say "the core of it". Check with `wc -l` before writing the number. [adfinder]

## Exp

- **The first line of Exp names the product.** Don't open with "one single api…" and leave the viewer to guess which one. [adfinder]
- **For "why build your own" videos, the thesis is focus:** a general agent with search, scrape and hundreds of Alexandria providers has to choose every time, whereas your own app calls only the providers you picked. The "things to consider" lines should argue for whatever the video actually builds (an app or an MCP server, not both). [adfinder]
- **Show a claim about agent behaviour on camera instead of asserting it**, and give a fallback line in case the recording doesn't show it ("it works, but that's a lot of tools to choose from"). [adfinder]
- **A view count does not mean the video uses the product.** Check the video before citing it as an example. "I Challenged Claude To Build A Profitable Service Business In 15 Minutes" is Claude writing a plan, then the creator running the business by hand. It is not Claude for Small Business. [claude-small-business]
- **If the user says a product isn't worth mentioning, cut it everywhere.** Titles, thumb, Exp, a later callback, and sources. Don't leave the frame hiding in a line about QuickBooks or HubSpot. [claude-small-business]
- **Name the real Alexandria skill on each step.** Read the skill file first. If none fits, say so and name the closest, including the part it does not cover. Don't leave a step as "the maps provider" when a skill exists, and don't pretend a US skill checked Companies House. [claude-small-business]
- **When the user says the script is fluffy, cut the asides.** Keep the step, the skill, the limit, and the result. Usage stats and provider counts can sit in Sources until they're needed on camera. [claude-small-business]
- **A site prompt names the real build path.** Higgsfield: stills before the builder, behaviour rather than a section list, `--type website --template scroll-scrub`. Firecrawl: `scrape --format branding,images` plus a full-page screenshot. Alexandria has no design-system skill, so the prompt says the facts come from the skills already run and forbids invented specs. [claude-small-business]

## Structure of build videos

- **One build per video.** If a second build exists (an MCP server alongside the app), give it one teaser line in the Outro ("that's the next video") and decide later from how the video does. [adfinder]
- **Order: Intro, Exp, Build your own, Demo, Outro.** The build comes first and the finished app is the payoff. Keep the Demo on the UI: what to click, with numbered `### 1.` beats. [adfinder]
- **Every demo in the script needs a real, runnable demo behind it**: an app, a tutorial branch, or an exact prompt. Map each `### n.` beat to what the user will run, and list how to run it in the Notes so they can go through the demos before recording. [adfinder]
- **The Demo shows only what the Intro hasn't.** If the Intro already showed a feature on a real example, cut that beat from the Demo. Keep two or three new beats, so the weight stays on the explanation and the build. [adfinder]
- **Say what a run costs** whenever viewers will spend their own credits following along: one line with the number, plus how the finished app avoids paying it twice (caching). [adfinder]
- **Write the build section from the real repo.** Read every tutorial branch before writing: what each one adds, the exact calls and options, line counts. Each branch becomes a numbered step with `[checkout <branch>, highlight ...]` cues and a `[results]` placeholder for the run. [adfinder]

- **The Outro can widen the idea instead of recapping it:** "swap those providers out and it's a different app", with three or four categories from the provider catalogue. [adfinder]
- **Tutorial code is for reading:** clear names over comments, explicit steps over clever ones, and each branch only adds to the last. Longer code is fine, but update any line count the script quotes. [adfinder]

## Voice

- **Punchy:** cut connecting phrases ("so...", "which is already really impressive", "let's go through exactly how I built it"). One idea per line, and lines short enough to say in one breath. [adfinder]
- **Titles pitch the build when the video is a build** ("I Built My Own Ad Spy Tool With Firecrawl"), not the feature list. [adfinder]

## Notes section

- **Add "Recording the build" and "Recording the demo" blocks** for anything the user demos: how to run it, which examples are cached or free, per-demo gotchas (missing data for a brand, things that are slow the first time), what to re-check on the day, and the settings to record at (light mode, window width). [adfinder]
- **Check caches before claiming something is instant.** Look before writing "it's cached" (for example, list the KV keys). [adfinder]
- **Optional "Build time" block** from session timestamps, worded so it stays accurate ("about two hours to the first working version", not "under an hour"). [adfinder]
- **Avoid list:** claims the product can't back up (TikTok ads when it shows TikTok creator posts, leads or sales from ads), naming the AI model when the product doesn't show it, and brands that have no data for a given demo. [adfinder]

## What the published videos show (Dec 2026)

Checked against the transcripts of the three newest long videos on the channel: a4MHEFD5VNI (CLAUDE.md rules, Dec 14, 6:17), gqPI0IFijuQ (Firecrawl Local, Dec 10, 5:29, about 33K views, the best performer), GAOr9ZFvUe8 (Hacker Tube, Dec 8, 7:00). Rules in SKILL.md were updated from these.

- **Hooks pay off in the first sentence.** Local: "you can now scrape, crawl and map entire websites from your own machine for free", then "but wait, if it's free ... why would anybody still pay", then a roadmap line, all inside 0:30. The other two open on a surprising specific result (an 80% prompt cut that didn't hurt, a person who built his own site) and pivot to "anyone can" or "three things you should do" within 30 seconds.
- **Exp starts "but first, what exactly is ...".** Local: 0:15 to 1:27, then setup. CLAUDE.md video: 0:30 to 2:31 because the research itself needed explaining; that is the long end.
- **Demos are prompts with a proof beat.** Local: typed prompt, then "I can prove this by logging into my dashboard" to show zero credits used. Hacker Tube: same prompt with and without Firecrawl, side by side. CLAUDE.md video: each rule variant run on the same task, his own percentages next to the source's, with an honest reason for the gap.
- **The favourite use case gets the biggest block and is announced.** Local: "the use case I'm most excited about" at 3:08, an always-on agent on a home server, about 40% of the video.
- **A catch is teased at about 1:13 and paid off at about 4:04, and becomes the sign-up moment** (search needs the cloud, so sign up for the free account, then the code).
- **Firecrawl Alexandria lands in the last 15 to 25% of all three, with a built example** (a viral-hooks platform, AdFinder, Hacker Tube sites). It is described as a library of data from providers; the counts differ per video, so recheck them.
- **Code and CTA:** the 1,000 extra credits code is spoken in all three, once, at the sign-up moment or the very end. No like, subscribe or comment asks anywhere. Two of three end on "check out the next video".
- **Length:** 5:29, 6:17 and 7:00 finished. The old "4 to 6 minutes" and "500 extra credits" lines in SKILL.md were out of date.
