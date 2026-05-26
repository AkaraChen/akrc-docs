---
title: Luna and Asahi
---



These are two different layers and should stay separate in your mental model.

## Luna

- Responsible for orchestration: task scheduling, workspace creation, agent execution, retries, and reporting.
- Entry point: `luna`.
- Compatible with multiple trackers (GitHub Project / Linear / Asahi).

## Asahi

- Responsible for Issue, Project, Comment, state, and history data models and APIs.
- Default local database: SQLite (`sqlite://asahi.db?mode=rwc`).
- Can run as an embedded local service or a standalone service.

## How they collaborate

- In `tracker: asahi` mode, Luna calls Asahi APIs over HTTP to read and update work.
- Luna never stores task source-of-truth; it consumes tracker data and applies policy.

## When to use which

- Local experimentation or one-person workflow: start with Asahi.
- Team workflows built on GitHub Projects: choose GitHub Project.
- Special needs requiring a different board model: consider Linear.
