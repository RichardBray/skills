---
name: video-to-article
description: Turn a video (local file or YouTube URL) into a developer-focused article that ranks in Google and gets quoted by AI answer engines, with the video embedded and frames from it as screenshots. Use when given a video file, a YouTube link or a demo/script directory and asked to "write an article for this video", turn a video into a blog post, or retrofit an older video post to a search-first question-and-answer structure.
license: MIT
metadata:
  author: RichardBray
  version: "1.0.0"
---

# Video to Article

Turns a video into an article written for a search query, not for the feed the video was made for. The video stays embedded for people who want to watch; the article is a set of self-contained answers that a reader, or an answer engine, can lift out one section at a time.

`guide.md` is the full authoring guide: structure, voice, frontmatter, screenshots, links and the checklist. Read its "Worked examples" before writing; they show the mistakes that get past a read-through.

## Before you start: the site

Find out, from the site repo's `CLAUDE.md`/`AGENTS.md`, its existing posts, or by asking the user once:

- where posts live and their format (MDX, Markdown, a CMS), and an existing post to copy the frontmatter from
- how a post embeds a video and how it joins a videos category or feed, if it has one
- where post images go and how they are referenced
- the commands that check a post (typecheck, lint, a local dev server) and anything generated from posts that must be committed
- the brand's own writing rules, if any; they win over `guide.md`

## Pipeline

1. **Get the video.** Prefer a local file if the user has one. Otherwise `uvx yt-dlp --merge-output-format mp4 -o <dir>/video.mp4 <url>` (the merge flag keeps it an `.mp4`). Ask for a manual download only if that fails.
2. **Transcribe it.** `scripts/transcribe.sh <video> [out-dir]` extracts audio with ffmpeg and transcribes it with Replicate's `incredibly-fast-whisper`, writing `transcript.txt` and `transcript.chunks.json` (timestamps per chunk). Needs `REPLICATE_API_TOKEN`. Any other transcript with timestamps works too.
3. **Gather sources.** The demo's script or code (exact snippets, in order), the transcript (what was actually said), and the product's official docs (to check every claim the video makes in passing). Nothing goes in the article that isn't in one of the three.
4. **Pick the target query** before writing. Check the top results for it with a web search and list the sub-questions they answer. See "Target query" in `guide.md`.
5. **Verify against live data.** Install and import lines come from the current docs, not the demo repo. Re-run anything numeric you can and use the live figure.
6. **Write the article** in the shape `guide.md` fixes: TL;DR, the video, an opening that answers the query, question-shaped sections that each open with a short code-free answer, terms defined before use, at least one table, at least one original number from the demo, and an FAQ list.
7. **Add screenshots** from the video with `scripts/crop-window.py`, which crops a frame to the screen recording and leaves out the backdrop and webcam. Every image is `.webp` and committed with the post.
8. **Check it.** Run the site's checks, render the page and look at a screenshot of it, curl every link for a 200, and walk the checklist in `guide.md`.
9. **Independent review.** Spawn a fresh subagent with the post, `guide.md` and the sources: walk the checklist, re-check every number and snippet, fix what it finds and report what it changed.
