# Hooks

The first sentence decides whether people keep watching. Test a new one per custom-hook video, and log it here.

## Researching a hook

Use the Firecrawl CLI and Alexandria (about 10 requests a minute, so run them one after another and retry on a rate limit):

1. `npx firecrawl-cli@alexandria scrape --alexandria youtube-com/videos/search_videos --options '{"query":"<topic> plugins","type":"shorts"}' --json > <file>`: Shorts on the topic with view counts. Search a few angles (the harness, the audience, "MCP", "connectors", "apps").
2. `npx firecrawl-cli@alexandria scrape --alexandria youtube-com/videos/video_transcript --options '{"video_id":"<id>"}' --json > <file>` for the top ten by views: the first sentence of each transcript is its hook.
3. TikTok search (`scrapecreators tiktok/search-videos`) shows what's popular but returns no transcripts.

Pick a pattern that has done well, write it for the video's audience, and keep it under about 5 s spoken.

## Patterns that worked (research, Nov 2026)

| Pattern | Example seen | Views |
|---|---|---|
| Too many options, you only need five | "Claude has over 100,000 skills, but honestly you only need five" | 852K |
| "<Harness> can now <job>" | several top Claude Shorts open this way | |
| "Most people don't realize..." | "Most people don't realize that there's over 60,000 Claude skills. I tested over 100..." | |
| "Don't use <harness> without these" (our control) | | 81K, the weakest |
| Enemy exposé | "Airlines are going to hate me for exposing this secret." (cheap flights with ChatGPT) | 2.5M |
| Secret / nobody tells you | "ChatGPT secret codes for students" | 4.3M |
| Stakes / challenge | "I gave this AI $5000 to invest..." | 4.1M |
| Leaked setup | "This Anthropic Hackathon winner just released his entire Claude Code setup for free." | 2.5M |
| Contrarian | "I'm officially done with ChatGPT." | 2M |
| Day one / beginner | "If you are just stepping into Claude Code, here are the five plugins you actually need from day one." | 142K |

## Hooks used

| Video | Hook | Intro | Result |
|---|---|---|---|
| ChatGPT marketing | Stop using ChatGPT without these 5 marketing plugins. | payoff deck | |
| ChatGPT job search | Stop using ChatGPT without these 5 job search plugins. | payoff deck | |
| ChatGPT small business | Your business doesn't need every ChatGPT app. Just these 5. | burst | |
| Claude recruiting | Claude can now handle your hiring. You just need these 5 connectors. | desk | |
| Claude finance | Most people don't realize Claude can run their finances. You only need these 5 connectors. | ledger | |
| ChatGPT deals | Never pay full price again. ChatGPT finds the deal with these 5 apps. | receipt | |
| Claude travel | Travel sites are going to hate this. Claude can now plan your whole trip with these 5 connectors. | clip (tilt-shift miniature airport) | |
| Claude Code | Just started using Claude Code? These are the only 5 plugins you need. | terminal | |
| ChatGPT investing | Wall Street pays thirty grand a year for this. ChatGPT gets you close with these 5 apps. | clip (Pixar investor riding a chart line) | |
| ChatGPT students | Most students don't know ChatGPT can do this. With these 5 apps. | clip (claymation raccoon waking on textbooks) | |
| ChatGPT social media | Your feed is about to blow up. ChatGPT runs your socials with these 5 apps. | clip (needle-felted fox creator, hearts burst from its phone); replaced a control cut the owner found flat | |
| Claude sales | Stop chasing leads by hand. Claude runs your whole pipeline with these 5 connectors. | clip (photoreal 1990s soap-opera VHS: a sweaty rep slams the phone down on "by hand", papers fly, facepalm) | |
| Claude SEO | SEO agencies charge three grand a month for this. Claude does it all with these 5 connectors. | clip (black-and-white 1940s film noir: a detective pins the last string on a corkboard, turns to camera and tips his hat; take sped to 1.2x so the look lands before the panel) | |
| ChatGPT renting | Landlords are going to hate this. ChatGPT finds your next place with these 5 apps. | clip (1930s rubber-hose black-and-white cartoon: a top-hatted landlord waves a rent-up notice, the wind snatches it and his hat, he flails and hops after them) | |
| ChatGPT car buying | Car dealers don't want you to know this. ChatGPT gets you the best deal with these 5 apps. | clip (1980s synthwave neon: a price-tag dealership sign sparks out, then a chrome wedge sports car peels away down the grid; real-car stills kept coming out DeLorean or Countach, so ask for an invented car) | |

Fill in Result (views, average view duration) once a video has been up a week, and lean toward what wins.

## TikTok titles and captions (research, Nov 2026)

From 136 English TikTok posts across eight AI-tool searches (`scrapecreators tiktok/search-videos`, most-liked, last six months), the 113 about ChatGPT, Claude or AI tools with 150K+ views:

- **Open with the claim the video makes,** in the same words as the hook. "Claude can now..." opened five posts with 200K-808K views; "Still using Claude without these settings? You're missing out." had 2.26M; "Everybody's installing the same Claude skills. Here are 5 that almost nobody knows about" had 1.43M.
- **Then list the five, numbered, one short line each** (what it does for you). List captions were saved at 5.8% of views against 4.0% for the rest of the top 30.
- **End with one ask:** a question ("Which one are you using already?") or "save this for later". Only 7 of the top 30 had an explicit CTA, so keep it to one.
- **About five hashtags,** broad then niche: `#ai #aitools` plus `#chatgpt` or `#claude #claudeai`, plus one for the audience (`#jobsearch`, `#smallbusinessowner`). Skip `#fyp`.
- The caption before the list runs about 150 characters (median).

Vary the closing ask between videos and note which one each used, so it can be compared later.
