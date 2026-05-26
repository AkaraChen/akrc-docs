---
title: Asahi Local Mode
---

If you want to try Luna with the least setup, start with Asahi. It runs the tracker locally, so you do not need to configure GitHub Project, Linear, or another hosted service first.

## Why start with Asahi

- It has fewer moving parts for the first run.
- Data stays local, so it is easy to inspect or reset.
- Luna can read and update tasks through the Asahi API.

## Start it

From the project root:

```bash
luna init
```

Choose Asahi during setup. When initialization finishes, open `WORKFLOW.md` and confirm that it contains a tracker configuration like this:

```yaml
tracker:
  kind: asahi
```

Then start Luna:

```bash
luna
```

If Luna connects to Asahi, finds tasks, and creates a `.luna/workspaces/...` directory, local mode is working.

## Asahi states

Asahi uses a small default issue workflow:

- `Backlog`
- `Todo`
- `In Progress`
- `Done`

Luna usually picks tasks from `Todo` and `In Progress`. `Done` is a terminal state and will not be scheduled again.

If you rename states, update `WORKFLOW.md` as well. Otherwise Luna may not find executable tasks.

## Run Asahi separately

Luna can start or connect to Asahi based on configuration. You can also start Asahi yourself:

```bash
ROCKET_PORT=49305 asahi
```

Then set `tracker.endpoint` in `WORKFLOW.md` to that service URL. This is useful when you need a fixed port, want to debug the API separately, or want multiple processes to share one Asahi service.
