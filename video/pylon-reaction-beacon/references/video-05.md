# video-05: /brag (Claude skill that makes launch videos)

Target: @Dubibubiii YouTube Short, 38.8 s. Export `pylon_05_v1.mp4`, 60.5 s.

- YouTube logged out: click "Reject all" on consent.youtube.com, click the player once (autoplay needs a gesture), then seek/play. `screenshot video` came out blank; full-page shots cropped to the player work. Caption track is empty logged out; record the audio with MediaRecorder (insta_audio.sh method) and get the transcript by importing the wav into the Beacon project (transcript job).
- Player crop in a 2560x2000 page: left 747, right 800, top 128, bottom 69, T(28, 31, 1.066). His page video led the audio by ~0.15 s: start his audio at mediaStart 0.15.
- Running a Claude Code plugin on camera: `/plugin marketplace add owner/repo`, `/plugin install x@x` (pick user scope so the repo isn't touched), clean up with `claude plugin uninstall x@x` and `claude plugin marketplace remove x`.
- A project's own hooks run too: Richard's repo has a Stop hook that made Claude Code refactor code after brag finished. Read `.claude/settings.json` before trusting a folder, keep that stretch out of the edit and tell Richard.
- When the tool opens its result (QuickTime), AeroSpace moves the terminal and the watchdog stops the take. That's fine as the natural end.
- Long session handover: `video-05-reaction/continue-with-cct.fish` copies the session jsonl + memory to `~/.claude-two` and resumes with `claude --resume <id>`; Rex can start it beside the current pane: `rex split -b "$REX_BLOCK" -- fish -l <script>`.
- Showing the tool's output: landscape result centred at scale 0.5625 on #171717 with its own audio at 0.6.
