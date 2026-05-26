---
title: Command Reference
---

Luna has very few day-to-day commands. Most of the time, you initialize a repository once and then keep `luna` running.

## `luna init`

Create the Luna configuration for the current repository.

```bash
luna init
```

Run this from the repository root when you connect a project for the first time. It asks for tracker, credential, and runtime choices, then creates or updates:

- `WORKFLOW.md`
- `.env.luna`
- `.gitignore` entries for Luna runtime directories

If you choose Asahi, you can start local testing immediately. If you choose GitHub Project or Linear, confirm that the token in `.env.luna` has the required permissions.

## `luna`

Start Luna's orchestration loop.

```bash
luna
```

After startup, Luna keeps working:

- Connect to or start the configured tracker.
- Poll for executable tasks.
- Create task workspaces.
- Start the runner and agent.
- Write progress, results, or failure reasons back to the tracker.

You usually do not need another Luna command. To stop it, press `Ctrl+C` in the terminal.
