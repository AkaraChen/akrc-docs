---
title: Getting Started (Beginner)
---



You do not need to know Rust, databases, or web frameworks to start. You only need to know what to run and what to expect.

## 0) First 30 seconds: the mental model

- Luna is not a one-shot command tool. It is an orchestrator that keeps running.
- `.luna` is workspace + state area for execution.
- `luna` and Asahi/Luna trackers are connected by configuration, not by hidden magic.

If you remember one thing: **you control the loop by `WORKFLOW.md`, and you start it with `luna`**.

## 1) The absolute minimum setup

From your repository root:

```bash
luna init
```

`luna init` is only needed the first time in a repository.

This creates:

- `WORKFLOW.md` – how Luna should work
- `.env.luna` – optional runtime tokens
- `.gitignore` entries for Luna workspaces and local Asahi DB

Then start:

```bash
luna
```

## 2) What happens when Luna runs

When you run `luna`, it behaves like this:

1. Load nearest `WORKFLOW.md`.
2. Start or connect to your selected tracker.
3. Poll tracker states periodically.
4. Pick candidate tasks.
5. Create one workspace per task.
6. Launch an agent session.
7. Report progress and completion results back to the tracker and workspace logs.
8. Retry if needed, and clean up finished workspace.

## 3) A beginner-safe workflow

Use this flow for your first week:

- Keep default runner config.
- Keep `max_concurrent: 1~2`.
- Keep tracker simple at first (Asahi local is usually the easiest).
- Use only two commands:
  - `luna init`
  - `luna`

## 4) Your first successful run checklist

- `luna init`
- `.env.luna` exists (if required by your tracker)
- `luna` starts and prints workspace/task lifecycle logs
- `luna` starts and does not immediately exit
- A new folder appears under `.luna/workspaces/`

If all are true, you are running correctly.

## 6) Read what to look for in Luna output

During your first run, normal output usually contains:

- "workflow loaded" / equivalent startup confirmation
- tracker discovery and polling messages
- candidate task selection
- workspace creation log (`.luna/workspaces/...`)
- progress updates and completion status

If output is noisy, this is still fine. For beginners, look for these patterns only.

## 7) Common mistakes for new users

- Running commands from wrong folder (no `WORKFLOW.md` nearby)
- Avoid assuming Asahi-only features are available in every tracker mode
- Editing a task file directly in `.luna/workspaces` manually
- Thinking Luna will create production-quality PRs without review and PR checks

## 8) Why this is still safe for beginners

- You control the workflow, not the agent.
- You can always stop and inspect what changed.
- Luna updates and posts comments so you have traceability.

Next step:

- Read [Core Concepts: Agents and Workflows](./../concepts/agentized-workflow)
