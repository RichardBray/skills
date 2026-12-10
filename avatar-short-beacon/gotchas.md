# Gotchas (avatar Shorts in Beacon)

Each cost time on the approved project. `short-edit-beacon/gotchas.md` has the general Beacon ones.

## Beacon
- `media_import` is refused inside `script`; `asset_place`, `clip_extendFrame` and everything else work there. A `script` is all-or-nothing: one bad call (a wrong argument to `safeAreas_check`) rolls back every edit before it.
- Imported images default to 5 s, and imports chain end to end. To put a clip in a busy spot: import it at 3000+, trim it to length there, `clip_move` it into place, then trim the end exact. Moving first fails with "would overlap media".
- Transform scale 1 is the media's own pixels, but `media_import` sets a scale that fits the canvas, so reset it: an 800-px-wide screenshot fills the width at 1.35 (1080/800); the 1920x1080 avatar full screen at 1.778. Check with `frame_at` after any new size.
- `media_replace` with a new file name; the same name serves the cached old file.
- `clip_set` on a callout needs the whole `callout.text` object (copy it, change the field, send it back), and a new callout's transform needs `rotationX`/`rotationY`.
- Two callouts can't overlap on one track: give each intro word its own track.
- `asset_place` of the avatar render brings its audio too: remove that clip or the voice doubles.
- `remove-background` shows the whole frame until its `matte` job finishes (80-100 s for a 50 s render).
- `music_duck` only works on music Beacon placed itself; on an imported file set volume and a fade by hand.
- `music_add` with `fit: "cut"` can fail with "would overlap media" though the file downloads: import it from `media/` yourself.
- One Auphonic clip spans every Short; split it at the gaps between them.
- After the app updates, this session's Beacon tools may stop connecting ("data version … is newer than this Beacon"). `project.json` in the `.beproj` can still be read directly to see the current state (times in ticks of 1/705,600,000 s).

## HeyGen
- `create_asset_upload` takes `filename`, `contentType`, `sizeBytes`; the S3 PUT needs `x-amz-server-side-encryption: AES256`.
- The API's default engine is Avatar 6 Turbo, which drifts off the lens: pass `{"type":"heygen-avatar-6"}`.
- 2K is refused on the plan; 9:16 Pro renders came back letterboxed.
- Look ids change when the user edits avatars in the app: `list_avatar_looks` if one 404s.

## Graphics renders
- Render `render.sh` jobs one at a time: parallel headless renders stalled at ~95 frames and one wrote another scene's frames.
- In zsh, pass scene/seconds pairs as `"${s%%:*}" "${s##*:}"`; space-separated strings don't split and make folders with spaces in their names.

## Epidemic Sound
- `vocals: false` gives the instruments-only stem, which can be silent for long stretches. Check a new music file's loudness over the used range (`ffmpeg -af volumedetect`) before calling it done.
