---
name: sa
description: Status update on the current work. Use when the user types /sa, or a bare "sa", "supdt", "sta upd", "status?", "where are we" or similar shorthand as the whole message. Reports what's done, check results, what's still running and what's open, without starting new work.
---

# sa: status update

A short report on where the work stands. Read, don't act: no edits, commits, pushes or new runs.

## Gather

Use what this conversation already established first. Then check only what's cheap and live:

1. **Repo**: current branch, `git status --short`, and whether it's ahead of or behind its remote. Note uncommitted files that aren't part of the task.
2. **Checks**: the last lint, typecheck, test and e2e results from this session, with pass or fail and when. Never rerun them for a status update. If none ran this session, say "not run this session".
3. **Running**: background tasks, dev servers and watchers this session started. Check they're actually alive (process or port) rather than assuming. Say when something stopped or died and what it exited with.
4. **Open**: unresolved items, decisions waiting on the user, and the next step.

In a fresh session with no history, say so in one line, then report what the repo shows (branch, uncommitted changes, recent commits, any handoff or plan file the user points to).

## Report

Short. Lead with a one-line verdict ("Done, nothing pushed" / "Blocked on X" / "e2e running"), then the four parts as brief bullets. Skip a part that has nothing to say. Correct anything an earlier message got wrong (a server reported running that has since stopped, say). No suggestions beyond the next step unless something is broken.
