# motion-blue-glass gotchas

- **Unplaced elements**: `.o` starts at opacity 0, so an element built but never `place()`d stays hidden. Before that fix, dropped titles drew unstyled at the top-left corner.
- **Pills need their width**: a pill is sized by its text; set `p._w = p.offsetWidth` before `place()`, or it centres on its left edge.
- **Word spans**: `words()` joins spans with no spaces and `.title span` carries the gap as margin. Joining with spaces doubled the spacing.
- **`overflow:hidden` on `.icon` clips the label** under it: icons don't set overflow.
- **zsh doesn't word-split `$args`**: write the ffmpeg contact-sheet helpers as bash scripts.
- **One render at a time**: render-html.ts uses debugging port 9334, so parallel renders collide.
- **Beacon caches media by file name**: write each revision to a new name (`-v2`) and `media_replace` to it.
- **`backdrop-filter` blurs what is behind it in the DOM**, not in the fake 3D: a glass card only frosts the elements with a lower z-index (placed further away).
- **Full renders are 1920 tall**: keep content between y -600 and +600 (world units, centre 0) so the TikTok/Reels UI doesn't cover it.
