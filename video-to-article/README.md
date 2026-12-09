# video-to-article

Turn a video into a developer-focused article written for a search query: question-shaped sections that each open with a short, quotable answer, terms defined before use, tables, original numbers from the demo, FAQs, and screenshots cropped from the video. Built to rank in Google and be quoted by AI answer engines.

## Installation

```sh
npx skills add https://github.com/RichardBray/skills --skill video-to-article
```

## Usage

```
/video-to-article [video file or YouTube URL]
```

The skill asks once where your site keeps posts and images, or reads it from the repo's `CLAUDE.md`/`AGENTS.md`. `guide.md` holds the full authoring rules and checklist.

## Prerequisites

- `ffmpeg` and Python 3 with Pillow (`uv run --with pillow`) for screenshots
- `REPLICATE_API_TOKEN` for `scripts/transcribe.sh`, or bring your own transcript
- `yt-dlp` (`uvx yt-dlp` works) when starting from a YouTube URL

## Scripts

- `scripts/transcribe.sh <video> [out-dir]` - transcript and per-chunk timestamps via Replicate's incredibly-fast-whisper
- `scripts/crop-window.py <frame> <out.webp> [--bg R,G,B] [--print]` - crop a frame to the screen recording, dropping the backdrop and webcam panel
