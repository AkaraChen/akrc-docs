---
title: Luna 和 Asahi
---



这两者属于不同层次，应该在心智模型中分开理解。

## Luna

- 负责编排：任务调度、工作区创建、代理执行、重试和汇报。
- 入口命令：`luna`。
- 支持多种 tracker（GitHub Project / Linear / Asahi）。

## Asahi

- 负责 Issue、Project、Comment、状态与历史等数据模型与 API。
- 默认本地数据库：SQLite（`sqlite://asahi.db?mode=rwc`）。
- 可作为嵌入式本地服务，也可作为独立服务运行。

## 它们如何协作

- 在 `tracker: asahi` 模式下，Luna 通过 HTTP 调用 Asahi API 读取和更新任务。
- Luna 从不保存任务事实来源（single source of truth），仅消费 tracker 数据并执行策略。

## 何时使用哪一个

- 本地试验或单人工作流：优先从 Asahi 开始。
- 基于 GitHub Projects 的团队协作：选择 GitHub Project。
- 需要不同看板模型时：考虑 Linear。
