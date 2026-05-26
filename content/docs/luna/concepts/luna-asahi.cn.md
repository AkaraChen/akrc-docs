---
title: Luna 和 Asahi
---

Luna 和 Asahi 经常一起出现，但它们不是同一个东西。

## Luna 做什么

Luna 是编排器。它关心的是“任务怎么被执行”：

- 连接 tracker。
- 挑选可以执行的任务。
- 创建隔离工作区。
- 启动 agent。
- 控制并发、重试和退避。
- 把进展和结果写回 tracker。

Luna 不保存 issue 的事实来源。它读取 tracker 里的任务，然后按照 `WORKFLOW.md` 执行。

## Asahi 做什么

Asahi 是 tracker 和数据服务。它关心的是“任务数据放在哪里”：

- project
- issue
- 状态
- 评论
- 标签
- wiki 节点
- 活动历史

本地模式下，Asahi 默认使用 SQLite 数据库，例如 `sqlite://asahi.db?mode=rwc`。

## 它们如何配合

当 `WORKFLOW.md` 里配置 `tracker.kind: asahi` 时，Luna 会通过 Asahi API 读取和更新任务。常见 API 路径包括：

- `/api/projects`
- `/api/issues`
- `/api/projects/<project>/wiki`

也就是说，Asahi 提供任务数据，Luna 负责把这些任务交给 agent 执行。

## 什么时候不用 Asahi

如果团队已经把任务放在 GitHub Project 或 Linear 里，可以直接让 Luna 连接这些 tracker。这个时候 Asahi 不是必需组件。
