---
title: Luna Docs
---



This documentation is written for people who are new to **agent-driven development**.

Luna is a long-running orchestrator. Asahi is a local issue-tracking service. They are designed to work together, but they are not the same product.

## 3-minute start for your first run

1. In your project folder, run:

```bash
luna init
```

2. At the end of setup, open the generated `WORKFLOW.md` and confirm your tracker is correct.

3. Start the orchestrator:

```bash
luna
```

If Luna keeps running and prints workspace lifecycle logs, your environment is correctly initialized.

## What you will learn

- What each part does and what it does not do
- How Luna picks and runs tasks
- How Asahi stores issues and project data
- How to start quickly with minimal config
- Which launcher commands are for users

## Read in this order (recommended)

1. [Getting Started](./guide/getting-started)
2. [Core Concepts: Agents and Workflows](./concepts/agentized-workflow)
3. [Luna vs Asahi (important)](./concepts/luna-vs-asahi)
4. [WORKFLOW Reference](./reference/workflow)
5. [FAQ](./operations/faq)

## Important one-line summary

- **Luna** runs the automation loop.
- **Asahi** provides issue data via API (projects, tasks, states, comments).
- **GitHub Project / Linear** can also be used as tracker sources.
