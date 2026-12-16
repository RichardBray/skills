# video-04: VoiceStudio ("free ElevenLabs on your laptop")

Target: julian.goldie_ reel, 63.6 s. Claim: 41K stars, free, local, clones voices. Export `build/pylon_04_v1.mp4`, 65.1 s, -15.5 LUFS. Approved as-is.

## Testing a local install with Claude Code on camera
- Run Claude Code in WezTerm with Richard's `cct` fish alias (separate config `~/.claude-two`, its own usage). Launch: `wezterm --config font_size=29 --config 'window_padding={left=70,right=1330,top=90,bottom=60}' start --class pylon-vs --cwd <dir> -- fish -l`, save the gui pid.
- Drive it with `WEZTERM_UNIX_SOCKET=~/.local/share/wezterm/gui-sock-<pid> wezterm cli send-text --pane-id 0 --no-paste` (text via stdin, Enter `\r` as a separate call; Shift+Tab `\x1b[Z`, Down `\x1b[B`). Read the screen with `wezterm cli get-text --pane-id 0`; it is busy while "esc to interrupt" shows (poll with a background until-loop).
- Record only the terminal's rectangle: `screencapture -x -v -R x,y,w,h out.mov`, stop with SIGINT, plus a watchdog that stops it if the window moves. Never record outside it (Richard's other windows).
- AeroSpace (tiling WM) is running: any new app window splits the screen and squishes the terminal (it also caused video-03's squished Chrome). Pad the terminal so the text column survives a split, and expect to resume with `cct --continue` in a second take.
- Use the creator's exact prompt. Let Claude Code ask its own questions (AskUserQuestion), and ask Richard for real decisions (licence choice).

## The beats that worked
- Star check on camera: `firecrawl github.com/<repo> | grep '\*\* stars'`. Do NOT grep loosely: `grep stars` printed a commit with a third party's email. Cut that stretch.
- The honest catch was licences: app AGPL, default model CC-BY-NC, picked Qwen3-TTS (Apache-2.0, "not verified" in the app).
- Gag: clone Pylon's own Fish voice (17.8 s of earlier beats) and play REAL then CLONED on full-screen yellow, "I don't like that.", faint clip.
- Red sketch circles on long terminal stills (licence question, "Things to know"); speed long waits 13-25x.

## Cleanup after approval
Installer `--uninstall` moves the app to Trash only. Also delete `~/Library/Application Support/<App>`, Logs, Preferences plist, the `~/.local/bin` link, and the PATH block it appends. `~/.zshrc` is a symlink into `~/dotfiles` (sed -i on the target). It created `~/.profile` and `~/.bashrc` from nothing and a fish `conf.d` file.
