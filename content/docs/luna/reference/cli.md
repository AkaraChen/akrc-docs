---
title: Starter Commands
---



For end users, Luna is intentionally simple: two commands are expected in daily use.

## 1) `luna init`

Generate project workflow files and connect the repo to a tracker.

```bash
luna init
```

When onboarding, run this once in your repository root and answer the interactive prompts.

- If your team uses Asahi, choose Asahi when prompted.
- For GitHub Project or Linear, follow their tracker prompts.
- `.env.luna`, `WORKFLOW.md`, and runtime directories are created as needed.

## 2) `luna`

Start Luna orchestrator loop.

```bash
luna
```

This command is the engine. After startup, Luna takes care of:

- discovering or reconnecting tracker state,
- selecting runnable work,
- creating temporary workspaces,
- running the agent workflow,
- and sending progress updates back to the configured system.

You usually do not need to run anything else from the command line.
