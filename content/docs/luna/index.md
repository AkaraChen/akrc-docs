---
title: Luna Docs
---

Luna is a long-running orchestrator for coding agents. It does not define tasks for you, and it does not replace code review. It keeps the execution loop stable: pick up work, create a workspace, run an agent, and report progress back.

Asahi is a local tracker and data service. You can use it to store projects, issues, states, and comments. You can also skip Asahi and connect Luna to GitHub Project or Linear.

## Get running in three minutes

From your project root:

```bash
luna init
```

After setup, open the generated `WORKFLOW.md` and confirm that `tracker` points to the task source you want.

Then start Luna:

```bash
luna
```

If Luna keeps printing tracker polling, task selection, workspace creation, or status update logs, the basic loop is working.

## Read these first

1. [Getting Started](./guide/getting-started)
2. [Asahi Local Mode](./guide/quick-start-asahi)
3. [How Luna and Asahi differ](./concepts/luna-vs-asahi)
4. [WORKFLOW.md Reference](./reference/workflow)
5. [FAQ](./operations/faq)

## Remember these three things

- **Luna** runs the automation loop.
- **Asahi** stores and serves issue data.
- **`WORKFLOW.md`** tells Luna which tracker to use, how to schedule work, and which runner to start.
