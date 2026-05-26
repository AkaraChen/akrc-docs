---
title: Operational Runbook
---



This section helps maintainers keep the system stable.

## Starting sequence

1. Ensure `WORKFLOW.md` is correct for the environment.
2. Start with:

```bash
luna
```

## Asahi database

- Default DB for local tracker: `./asahi.db`
- Keep permissions and backups for project handoffs.

## Safe defaults for newcomers

- Keep concurrency low initially (`max_concurrent: 1` or `2`).
- Keep `max_turns` conservative until prompts are stable.

## Daily diagnostics

- Check `luna` console logs for:
  - tracker polling
  - selected task list
  - state transitions
- Confirm workspaces are created and cleaned as expected.

## Emergency stop

- Stop with `Ctrl+C`.
- Pending workers receive stop signal and current workspace can be inspected.

## If docs are copied elsewhere

You now only need markdown files:

- `docs/index.md`
- `docs/guide/*`
- `docs/concepts/*`
- `docs/reference/*`
- `docs/operations/*`
