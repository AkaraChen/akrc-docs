---
title: How Luna and Asahi differ
---

When you are not sure whether a problem belongs to Luna or Asahi, ask: is this about how work is executed, or where task data lives?

## Luna problems

These usually belong to Luna:

- Why a task was not scheduled.
- Why one task ran, or several tasks ran.
- Which runner starts the agent.
- Whether a failed task should retry.
- Where workspaces are created.
- When comments and states are written back to the tracker.

These behaviors mostly come from `scheduler`, `runner`, `workspace`, and `polling` in `WORKFLOW.md`.

## Asahi problems

These usually belong to Asahi:

- How projects and issues are stored.
- Which states an issue can have.
- How comments, labels, and wiki nodes are stored.
- Where the local database lives.
- Whether the Asahi API returns task data correctly.

These are tracker data model questions. Luna consumes this data, but it does not become the issue database.

## Simple rule

- If the question is “why does Luna not run, how many tasks does it run, or what happens after failure,” check Luna configuration and logs first.
- If the question is “does the task exist, what is its state, or did a comment get written,” check the tracker first. In Asahi mode, that means Asahi.

## Common combinations

- Local trial: Luna + Asahi.
- Existing GitHub Project workflow: Luna + GitHub Project.
- Existing Linear workflow: Luna + Linear.

As long as a tracker can provide tasks, Luna can act as the execution layer.
