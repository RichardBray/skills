# Hooks

## Instagram research (Nov 2026)

16 Reel searches through Alexandria (`scrapecreators` `instagram/search-reels`, 2 credits each; read big results with the `firecrawl` `bash` workspace and `jq`, no `@tsv`). About 150 AI and tech Reels. View counts are Google-indexed and captions stand in for the spoken hook, so treat this as direction.

| Pattern | Views seen |
|---|---|
| "This is the craziest/wildest ChatGPT use case I've ever seen", then the action at once ("You start by taking a photo of...") | 2.39M, 1.56M, 367K, 221K |
| "My <thing> now runs on Claude" (show the whole system) | 1.6M |
| "Most people / 99% of people don't know..." | 228K, 145K, 101K, 76K |
| Problem, then fix ("How to make ChatGPT stop lying") | 162K |
| "Claude can now..." | 26K-62K |
| "Apparently you can now..." (a discovery, not a joke) | 44K, 31K, 8K |
| "Before you <buy/sign>..." | 13K |

"Apparently ChatGPT knows me" trend jokes stayed under 20K. The owner dislikes the "craziest use case" opener for these videos.

## Hooks used

| Video | Hook | Intro | Result |
|---|---|---|---|
| Creatine chews (supplement claim check), exported 2026-11-27 (30.9 s, `jobs-hunt-v6.beproj` 371 to 401.9 s, `creatine-gummies-too-weak-check-with-claude.mp4`) | Apparently your creatine gummies might be too weak to do anything. Here's how Claude can check this in five steps. | 3D gummy bear fails a 50 kg lift (Nano Banana still + Seedance 2.5 via `maya-short/scripts/gen.py`), hook text over the dark top, whip-blur into Setup. The hook is one baked clip (`creatine/intro/hook-v1.mp4`, ffmpeg `xfade=hblur` into the Setup base) so the text and sticker blur with the bear | |
| Startup offer runway check (Linear), exported 2026-11-27 (28.1 s, `jobs-hunt-v6.beproj` 412 to 440.05 s, `startup-money-left-runway-check-with-claude.mp4`) | Most people never check if a startup has money left before they take the job. Claude does it in five steps. | 3D piggy bank in a grey hoodie on a night-office desk (Nano Banana still `runway/intro/pig-b.jpg` + Seedance 2.5 take C) flips over, shakes, one coin pops out, embarrassed look to camera; hook text "Does your startup have money left?" over the dark top, whip-blur into Setup. Take D was dropped: its coin flew upward | |
| Ozempic vision loss (post-marketing safety signal triage, ChatGPT), exported 2026-11-27 (38.0 s, `jobs-hunt-v6.beproj` 450 to 488 s, `ozempic-vision-loss-label-check-with-chatgpt.mp4`) | There are 838 reports of sudden vision loss on Ozempic's main ingredient. Is it on the label? ChatGPT checks in five steps. | 3D brass magnifying-glass detective in a deerstalker walks along a long scroll of blurry fine print, the print runs out to blank paper, it gasps at camera (all on Higgsfield: Nano Banana Pro still `ozempic/intro/mag-b-1.png`, Seedance 2.5 `omni_reference` 9 s 720p, 63 credits). The gasp came at 8.3 s, after the whip, so the clip is sped up 12% in the bake (`setpts=0.88*PTS`) to land it under "Is it on the label?"; hook text over the dark top, whip-blur into Setup (`ozempic/intro/hook-v1.mp4`) | |
| Miami cosmetic surgeon (referral specialist vetting, Dr. Orlando Llorente, ChatGPT), exported 2026-11-27 (31.35 s, `jobs-hunt-v6.beproj` 500 to 531.35 s, `miami-cosmetic-surgeon-check-with-chatgpt.mp4`) | Before you book a cosmetic surgeon in Miami, check this. ChatGPT does it in five steps. | 3D flamingo in a paper gown and heart sunglasses in a neon Miami waiting room (Higgsfield: Nano Banana Pro still `surgeon/intro/flam-b-1.png`, Seedance 2.5 `omni_reference` 6 s 720p, 42 credits): the clinic door creaks open, it gulps (accordion neck), drops its sunglasses and stares at camera by 3.9 s; hook text "A cosmetic surgeon in Miami?" / "Check this first" over the dark top, whip-blur into Setup | |
| Bank health (bank counterparty check, Synchrony Bank, Claude), exported 2026-11-28 (31.6 s, `jobs-hunt-v6.beproj` 545 to 576.6 s, `is-your-bank-healthy-check-with-claude.mp4`) | 99% of people never check if their bank is actually healthy. Claude does it in five steps. | 3D steel vault-door character hugging a coin pile (Higgsfield: Nano Banana Pro still `bank/intro/vault-b-1.png`, Seedance 2.5 `omni_reference` 6 s 720p, take B of 2, 84 credits): a coin rolls away, it stretches an arm out without getting up and pulls it back, then a sweaty nervous grin at camera from 4.3 s. Take A jumped from mid-lunge back to the pile in one frame; the seated-grab prompt fixed it. Take B is framed closer (no dark top), so the bake darkens the top with a `geq` gradient; hook text "Is your bank actually healthy?", whip-blur into Setup | |
| Movers (trucking carrier safety vetting, Two Men and a Truck Austin North, ChatGPT), exported 2026-11-28 (29.0 s, `jobs-hunt-v6.beproj` 590 to 619 s, `are-your-movers-licensed-check-with-chatgpt.mp4`) | Moving out of state? Check if your movers are even licensed. ChatGPT does it in five steps. | 3D cardboard moving-box character hugging a lamp at the foot of a truck ramp at dusk (Higgsfield: Nano Banana Pro still `movers/intro/box-b-1.png`, Seedance 2.5 `omni_reference` 6 s 720p, take B of 2, 84 credits): it stumbles, the lamp flies up and drops back into its arms, then an awkward 'nothing happened' grin at camera from 4.5 s. Take A's catch was a one-frame jump and its grin came after the whip; asking for 'one smooth continuous motion, staying on its feet' and 'by the fourth second' fixed both. Hook text "Moving out of state?" / "Are your movers even licensed?", whip-blur into Setup | |

Fill in Result (views, average view duration) once a video has been up a week.
