---
title: Luna 与 Asahi 的区别
---

判断一个问题属于 Luna 还是 Asahi，可以先问一句：这是“怎么执行任务”的问题，还是“任务数据在哪里”的问题？

## 属于 Luna 的问题

下面这些通常是 Luna 负责：

- 为什么没有调度某个任务。
- 为什么一次跑了多个任务，或只跑了一个任务。
- agent 使用哪个 runner 启动。
- 任务失败后是否重试。
- 工作区创建在哪里。
- 状态和评论什么时候写回 tracker。

这些行为主要由 `WORKFLOW.md` 里的 `scheduler`、`runner`、`workspace`、`polling` 等配置决定。

## 属于 Asahi 的问题

下面这些通常是 Asahi 负责：

- project 和 issue 如何保存。
- issue 有哪些状态。
- 评论、标签、wiki 节点如何存储。
- 本地数据库放在哪里。
- Asahi API 是否能正常返回任务数据。

这些问题和 tracker 数据模型有关。Luna 会消费这些数据，但不会把自己变成任务数据库。

## 一个简单判断

- 问题是“Luna 为什么不跑、怎么跑、跑几个、失败怎么处理”：先看 Luna 配置和日志。
- 问题是“任务是否存在、状态叫什么、评论有没有写入”：先看 tracker，Asahi 模式下就是看 Asahi。

## 常见组合

- 本地试用：Luna + Asahi。
- 已有 GitHub Project：Luna + GitHub Project。
- 已有 Linear 流程：Luna + Linear。

只要 tracker 能提供任务，Luna 就可以作为执行层接上去。
