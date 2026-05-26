---
title: WORKFLOW.md Reference
---

`WORKFLOW.md` is Luna's main configuration file. Luna uses it to decide where tasks come from, how work is scheduled, where workspaces are created, and which command starts the agent.

The file has two parts:

- **front matter**: YAML configuration at the top.
- **prompt body**: instructions below the YAML, passed to the agent.

## Minimal Asahi configuration

This is a good starting point for local testing:

```yaml
---
tracker:
  kind: asahi
  db: ./asahi.db
  port: 49305

polling:
  interval_ms: 30000

workspace:
  root: ./.luna/workspaces

hooks:
  timeout_ms: 60000

scheduler:
  max_concurrent: 4
  max_turns: 20
  retry_backoff_ms: 300000

runner:
  kind: codex
  command: codex app-server
  approval_policy: never
  thread_sandbox: danger-full-access
  turn_sandbox_policy:
    type: dangerFullAccess
---
# Luna Workflow

You are an automated coding agent.
```

For a first run, lower `scheduler.max_concurrent` to `1` or `2`. Raise concurrency only after the loop is stable.

## Settings you will change most

- `tracker`: the task source. This decides whether Luna connects to Asahi, GitHub Project, or Linear.
- `runner`: how the agent starts. This controls the command, permissions, and sandbox behavior.
- `scheduler`: scheduling rules. This controls concurrency, maximum turns, and retry backoff.
- `polling`: how often Luna checks the tracker.
- `workspace`: where temporary task directories are created.
- `hooks`: optional lifecycle hooks and timeout limits.

## Why these settings matter

- If `tracker` is wrong, Luna may never find work.
- If `scheduler` is too aggressive, too many agents may edit code at once.
- If `runner` is wrong, the agent may fail to start or run with the wrong permissions.
- If `workspace` points to the wrong place, task output becomes harder to inspect and clean up.

## Switch from Asahi to GitHub Project

Start by changing `tracker`:

```yaml
tracker:
  kind: github_project
  owner: your-org
  project_number: 12
```

You can usually keep `scheduler`, `runner`, and `workspace` unchanged. After switching, check that your configured state names match the real GitHub Project board.

## After editing

After changing `WORKFLOW.md`:

1. Confirm the YAML syntax is valid.
2. Confirm tracker state names match the real board.
3. Start `luna` with low concurrency.
4. Watch for tracker connection, task discovery, workspace creation, and status updates.
