---
title: Asahi-first Quick Start
---



Asahi-first is the easiest onboarding path.

## Why Asahi-first?

- No external tracker setup required.
- Local data + local state.
- Works well for learning the Luna loop.

## Step-by-step

```bash
luna init
luna
```

After init, open the workspace folder and check the generated `WORKFLOW.md` to confirm Asahi is selected.

Then start with:

```bash
luna
```

## Asahi state model (important)

- `Backlog`
- `Todo`
- `In Progress`
- `Done`

For Luna, active states by default are:

- `Todo`
- `In Progress`

`Done` is terminal.

## Optional: use Luna and Asahi separately

`luna` can auto-start Asahi when configured, but you can also run Asahi manually:

```bash
ROCKET_PORT=49305 asahi
```

Then point `tracker.endpoint` at that URL in `WORKFLOW.md`.
