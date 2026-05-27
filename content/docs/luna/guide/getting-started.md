---
title: Getting Started
---

You do not need to learn Rust, databases, or web frameworks before using Luna. For the first run, focus on one complete loop: initialize the project, start Luna, and confirm that it can read work from a tracker and create a workspace.

## Terms to know first

- **Luna**: the long-running orchestrator.
- **tracker**: the task source, such as Asahi, GitHub Project, or Linear.
- **`.luna`**: the runtime workspace and state directory.
- **`WORKFLOW.md`**: the configuration and prompt that control Luna.

In short: you maintain tasks in the tracker, define rules in `WORKFLOW.md`, and Luna starts agents under those rules.

## Initialize the project

From the repository root:

```bash
luna init
```

You usually run this once per repository. It creates or updates:

- `WORKFLOW.md`: the main Luna configuration file.
- `.env.luna`: optional runtime credentials and tokens.
- `.gitignore`: entries for Luna workspaces, local databases, and other runtime files.

After initialization, open `WORKFLOW.md` and confirm that `tracker` is the task source you want.

## Start Luna

```bash
luna
```

Luna keeps running. In a normal loop, it will:

1. Load the nearest `WORKFLOW.md`.
2. Connect to the configured tracker.
3. Poll for executable tasks.
4. Create an isolated workspace for a selected task.
5. Start an agent session.
6. Write progress, results, or failure reasons back to the tracker.
7. Retry, limit concurrency, and clean up completed workspaces according to configuration.

## Recommended first run

- Keep the default runner settings.
- Set `max_concurrent` to `1` or `2`.
- Start with Asahi if you want the fewest external dependencies.
- Use only two commands at first: `luna init` and `luna`.

## How to know it worked

The basic loop is healthy if you see these signs:

- `luna` starts and does not immediately exit.
- The console shows tracker connection or polling logs.
- The console shows task selection, workspace creation, or status update logs.
- A new task directory appears under `.luna/workspaces/`.
- The tracker issue receives a comment, status update, or progress update.

If the logs are noisy, do not read every line on the first run. Check whether Luna stays alive, finds work, and writes results back.

## Common mistakes

- Running the command in the wrong directory, so Luna cannot find `WORKFLOW.md`.
- Assuming Asahi-specific features exist in GitHub Project or Linear mode.
- Manually editing runtime files under `.luna/workspaces`.
- Treating Luna output as production-ready without human review and PR checks.

Next: [Asahi Local Mode](/en/luna/guide/quick-start-asahi).
