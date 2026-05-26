---
title: Operational Runbook
---

This page is for people maintaining Luna. It focuses on where to look when something goes wrong.

## Before startup

Check these first:

- You are in the target repository.
- `WORKFLOW.md` exists and points to the right tracker environment.
- Required tokens are present in `.env.luna`.
- If you use Asahi, the database path, port, and permissions are correct.

Then run:

```bash
luna
```

## Safe defaults

For a new project, or while the prompt is still changing, start conservatively:

- Set `scheduler.max_concurrent` to `1` or `2`.
- Keep `scheduler.max_turns` modest.
- Let a small number of tasks complete before increasing concurrency.

This makes failures easier to diagnose and keeps review volume manageable.

## What to watch

During normal operation, watch for:

- Luna loading `WORKFLOW.md`.
- Successful tracker connection.
- Candidate tasks during polling.
- New directories under `.luna/workspaces/...`.
- Comments, states, or failure reasons written back to the tracker.

If polling never finds candidates, check tracker state names and authentication first.

If a task is selected but no agent starts, check `runner` configuration first.

## Asahi database

Local Asahi normally uses a project database such as:

```text
./asahi.db
```

During handoff, decide whether the database file needs backup, whether it belongs in deployment, and which user needs read/write permissions.

## Emergency stop

In the terminal running Luna, press:

```bash
Ctrl+C
```

Luna sends a stop signal to the current worker. After it stops, inspect the workspace, tracker comments, and logs before deciding whether to restart, retry, or take over manually.

## Moving these docs

If you only move the docs content, keep at least these directories:

- `docs/index.md`
- `docs/guide/*`
- `docs/concepts/*`
- `docs/reference/*`
- `docs/operations/*`
