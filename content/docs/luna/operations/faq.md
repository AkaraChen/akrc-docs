---
title: FAQ
---



## I don’t understand agent-driven development at all

Think of it like this:

- You are the team lead.
- Luna is the operations manager.
- The agent is the coder it temporarily dispatches.

You define the tasks and constraints. The agent executes repetitively.

## Why is my task never started?

- Tracker may report wrong active states.
- The task might already be terminal state.
- `.env.luna` / authentication issue for external trackers.

Check `WORKFLOW.md` to confirm:

- correct tracker selected,
- state names match the tracker reality,
- credentials are valid.

If the settings are correct, restart `luna` and watch startup output for:

- tracker connection established,
- workspace creation,
- state updates for at least one task.

## Can Luna and Asahi be on separate machines?

Yes, by setting `tracker.endpoint` for Asahi instead of local DB-based setup.

## Is Luna replacing code review?

No. Luna automates changes and updates. Human review and PR merge remain required.
