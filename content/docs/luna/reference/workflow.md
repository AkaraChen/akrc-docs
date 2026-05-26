---
title: WORKFLOW.md Reference
---



`WORKFLOW.md` is where most “how Luna behaves” decisions live.

It has two parts:

- front matter (YAML config)
- prompt body (instructions sent to agent)

## Minimal Asahi-oriented template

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

You are an autonomous coding agent...
```

## Recommended sections for beginners

- `tracker`: source of work items
- `runner`: agent command and limits
- `scheduler`: concurrency and retry
- `polling`: loop frequency
- `workspace`: where isolated clones/checkouts are created
- `hooks`: optional command hooks around task lifecycle

## Why these matter

- Wrong scheduler settings can overload your system.
- Wrong tracker settings can cause no tasks being picked.
- Wrong runner settings may break sandbox behavior.

## Switching from Asahi to GitHub Project

Change only these essentials:

```yaml
tracker:
  kind: github_project
  owner: your-org
  project_number: 12
```

Then you can keep scheduler and runner mostly unchanged.

## Practical editing habits

- Keep `tracker` states aligned with real board states.
- Commit `WORKFLOW.md` changes after testing syntax.
- Restart is automatic if using file reloading; but a clean first run is still recommended.
