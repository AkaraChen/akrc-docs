---
title: Luna 与 Asahi 对比
---



这是关键区别。

## Luna

Luna = **编排器**。

它负责：

- 监听 tracker
- 调度任务
- 创建隔离工作区
- 执行代理轮次
- 重试与退避
- 向 tracker 写入评论与状态更新

Luna 并不单独拥有 issue 的数据模型。

## Asahi

Asahi = **tracker / 数据服务**。

它负责：

- 项目
- issue
- 状态
- 评论
- 标签
- wiki 节点
- 活动历史

其 API 示例路径包括：

- `/api/projects`
- `/api/issues`
- `/api/projects/<project>/wiki`

当配置为 `tracker: asahi` 时，Luna 会调用 Asahi API 来发现并更新工作。

## 一个实用判断标准

如果行为问题是**“从哪里读取/更新任务”**，则属于 Asahi。

如果问题是**“如何并发跑多个任务、如何重试和限流”**，则属于 Luna。

## 再补一条

Luna 也可使用 GitHub Project 或 Linear tracker，在这些模式下不需要 Asahi。
