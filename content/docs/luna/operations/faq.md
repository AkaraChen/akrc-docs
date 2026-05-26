---
title: FAQ
---

## I do not understand coding agents yet. How should I think about Luna?

Start with this split:

- You write clear tasks and acceptance criteria.
- The tracker stores tasks and states.
- Luna hands tasks to agents.
- The agent tries to complete the task inside a workspace.

Luna is not a system that chooses product direction on its own. It runs the tasks you already defined, under the rules you configured.

## Why does my task never start?

Check three things first:

1. Luna loaded the right `WORKFLOW.md`.
2. The tracker actually has a task in an executable state.
3. Tokens or authentication settings in `.env.luna` are valid.

Common causes include:

- Starting `luna` from the wrong directory.
- State names in `WORKFLOW.md` do not match the real tracker states.
- The issue is already in a terminal state such as `Done`.
- A GitHub Project or Linear token does not have enough permission.
- Asahi is not running, or its port does not match the configuration.

If the configuration looks correct, restart `luna` and watch startup logs for tracker connection, task polling, and workspace creation.

## Can Luna and Asahi run separately?

Yes. Set `tracker.endpoint` in `WORKFLOW.md` to a remote Asahi service.

This is useful when a team shares one Asahi service, or when tracker data needs to live on a specific machine.

## Does Luna replace code review?

No. Luna can execute tasks, post progress, and summarize results, but humans still need to review the code.

Treat Luna output like changes from any other developer: run tests, read the diff, request fixes if needed, and then decide whether to merge.

## Can I edit files inside `.luna/workspaces` directly?

You can inspect them during debugging, but do not treat that directory as your normal development workspace. Luna may clean, retry, or recreate those files.

If you need to keep a result, move it through the normal PR, patch, or review process.
