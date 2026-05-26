---
title: Agents and Workflows
---

Luna is not about letting an agent decide what to do on its own. It puts an agent inside a defined workflow. Tasks come from a tracker, rules live in `WORKFLOW.md`, and the agent works inside those boundaries.

## How one task runs

A typical task goes through these stages:

1. An executable issue appears in the tracker.
2. Luna polls the tracker and decides whether the issue should be scheduled.
3. Luna creates an isolated workspace for the task.
4. The runner starts an agent with the issue content and `WORKFLOW.md`.
5. The agent makes changes, reports progress, or explains why it failed.
6. Luna writes the result back to the tracker and decides whether to continue, retry, or stop.

The point is traceability. For each run, you should be able to answer where the task came from, who ran it, what happened, and where the result was recorded.

## What `WORKFLOW.md` controls

`WORKFLOW.md` contains two kinds of content:

- YAML configuration: tells Luna which tracker to use, how to schedule work, and which runner to start.
- Prompt instructions: tell the agent how to work.

Configuration changes how Luna runs. Prompt instructions change how the agent behaves. Keeping both in one file makes the automation rules easier to review and version.

## Why Luna uses isolated workspaces

Luna creates a separate workspace for each task instead of letting several agents edit the main working tree at once. That reduces a few risks:

- Tasks overwriting each other's changes.
- Failed runs polluting the main workspace.
- Losing track of which issue produced which diff.

The workspace is runtime state, not a long-term development directory. In normal use, Luna and the runner own it. Humans inspect it during debugging or review.

## What humans still own

Luna can execute tasks automatically, but it does not replace engineering judgment. You still own:

- Clear issues and acceptance criteria.
- The boundaries and limits in `WORKFLOW.md`.
- Review of agent-generated code.
- The decision to merge a PR or ship a change.

Treat Luna as the execution layer, not the final decision maker.
