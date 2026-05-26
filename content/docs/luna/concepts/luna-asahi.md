---
title: Luna and Asahi
---

Luna and Asahi often run together, but they are not the same thing.

## What Luna does

Luna is the orchestrator. It answers the question “how should work be executed?”:

- Connect to a tracker.
- Pick executable tasks.
- Create isolated workspaces.
- Start agents.
- Control concurrency, retries, and backoff.
- Write progress and results back to the tracker.

Luna does not store the source of truth for issues. It reads tasks from a tracker and runs them according to `WORKFLOW.md`.

## What Asahi does

Asahi is a tracker and data service. It answers the question “where does task data live?”:

- projects
- issues
- states
- comments
- labels
- wiki nodes
- activity history

In local mode, Asahi uses SQLite by default, for example `sqlite://asahi.db?mode=rwc`.

## How they work together

When `WORKFLOW.md` uses `tracker.kind: asahi`, Luna reads and updates work through the Asahi API. Common API paths include:

- `/api/projects`
- `/api/issues`
- `/api/projects/<project>/wiki`

Asahi provides task data. Luna gives that work to agents and reports results back.

## When Asahi is optional

If your team already keeps work in GitHub Project or Linear, Luna can connect to those trackers directly. In that setup, Asahi is not required.
