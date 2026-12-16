# Worked example: video-02 (Tunde Alao, "how i taught claude to find work emails")

Folder: `~/fc/videos/faceless/video-02-reaction/` (PLAN.md has the full research, decisions and recording notes). Final: `build/pylon_02_v2.mp4`, 61 s, -14.8 LUFS, approved by Richard ("really good").

## Timeline (v2)

| Time | Screen | Pylon | Audio |
|---|---|---|---|
| 0-2.9 | Original reel, cropped to the player | skeptical peek pops in at 1.4 | Tunde's own line ("My Claude can help me find work emails for people I want to reach.") |
| 2.9-6.2 | Reel keeps playing, muted | peek | "This guy says Claude can find anyone's work email." |
| 6.2-7.6 | yellow | deadpan full, push-in | "Anyone's?" + whoosh |
| 7.6-9.5 | yellow | pose_laptop full | "Fine. Let's test it." |
| 9.5-14.9 | Plugins search (cropped to the Firecrawl rows), detail page, "Added" | skeptical peek | "Step one. Connect Firecrawl in Claude. Two clicks." |
| 14.9-19.6 | Prompt 1 typed, waiting at 4x | thinking peek | "Now. My boss's work email." |
| 19.6-21.0 | Answer, name/email/sources blurred, email circled | impressed peek | "Wait. It found it…" |
| 21.0-23.6 | deadpan_to_shocked full on yellow | (in clip) | "…Verified and everything." + boing |
| 23.6-27.0 | Answer with "Alex Chen" / a***@example.com labels | skeptical peek | "Blurred, obviously. I like my job." |
| 27.0-29.8 | deadpan_to_broken full on yellow (faint, falls) | (in clip) | "That's my boss. Moving on." + slide whistle |
| 29.8-36.5 | Prompt 2 typed, waiting at 4x | thinking peek | "Harder one. Who runs influencer marketing at Red Bull UK?" |
| 36.5-41.8 | UK team table with fictional names | impressed peek | "Names. Roles. Even how long they've been there." |
| 41.8-43.8 | Freeze on "Using Firecrawl: Look up and enrich people", circled | impressed | "It's not just Googling. It's pulling from Firecrawl Alexandria." |
| 43.8-51.6 | alexandria.firecrawl.dev hero, then leaderboard (credits column cropped, played at 1/3 speed) | impressed | "A library of real data sources. Claude picks the right one." + whoosh |
| 51.6-57.1 | Table freeze, LinkedIn link circled | skeptical peek | "One catch. The job titles come from LinkedIn, so double-check before you hit send." |
| 57.1-58.8 | yellow | pose_clipboard + "4/5" pop | "Four out of five." + whoosh + ding |
| 58.8-61.0 | yellow | deadpan full | "What should I test next?" |

Every Pylon entry gets a pop.

## Epidemic SFX ids (via Beacon `sfx_addMany`)

- (retired, do not use) pop `5c5c3085-0e0b-4c29-bba3-c8779dc6daa9` "Cartoon, Pop, Small Lid" (volume 0.35)
- whoosh `35e5d4a6-38e2-4aeb-8540-e415b3e85b83` "Swooshes, Whoosh, Hard, Impact, Short" (0.3)
- boing `f9330eb0-2dbb-4f37-9fd1-d9e5e27d4fa3` "Cartoon, Boing, Cartoon Comic Expressions, Boing", trimmed to 1.3 s (0.3)
- fall `d854c744-8f52-44d4-a418-d47a571d9169` "Cartoon, Impact, Fall, Slide Whistle, Descend, Impact" (0.3)
- ding `06dbcd9d-b37e-4cca-bb9f-a959463fc220` "Bells, Handbell, Call Bell, Elevator, Ding" (0.3)

## Mask boxes used (Beacon coords, 1080x1920 claude.ai take at 2x)

These only fit that take; re-measure every new take with `word_boxes.py`.
- CEO answer: name (-105, 452, 184x56), email (-273, 410, 300x56), "No credits were charged" (-175, 41, 580x56), sources list (-194, -137, 410x170).
- Red Bull table: lead name in sentence (-339, 369, 228x56), table names (-382, 46, 150x104) and (-403, -492, 110x104), "Adam's boss" (182, -722, 130x50).

## What Richard changed after v1

- Open on the original creator **talking with his own audio** for one line, then cut to Pylon.
- The white wedge under the fallen Pylon (a MAGI artefact) had to go: `fix_white_wedge.py`.
