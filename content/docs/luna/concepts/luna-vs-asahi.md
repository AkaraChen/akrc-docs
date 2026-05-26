---
title: Luna vs Asahi
---



This is the key distinction.

## Luna

Luna = **orchestrator**.

It is responsible for:

- watching the tracker
- scheduling tasks
- creating isolated workspaces
- running agent turns
- retrying and backoff
- comment/state updates to the tracker

Luna does not own issue data model by itself.

## Asahi

Asahi = **tracker/data service**.

It owns:

- projects
- issues
- states
- comments
- labels
- activity history

Its API paths include:

- `/api/projects`
- `/api/issues`
When configured as `tracker: asahi`, Luna calls Asahi APIs to discover and update work.

## Practical rule of thumb

If a behavior question is about **“where to fetch/update tasks”**, it belongs to Asahi.

If it is about **“how to run many tasks, with retries and limits”**, it belongs to Luna.

## One more thing

Luna can also use GitHub Project or Linear trackers. In those modes, Asahi is not required.
