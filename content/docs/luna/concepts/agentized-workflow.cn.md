---
title: Luna 与 Asahi
---



这是关键区别。

## Luna

Luna = **编排器**。

它负责：

- 监听 tracker
- 调度任务
- 创建隔离工作区
- 执行代理轮次（agent turn）
- 重试与退避
- 向 tracker 写入评论/状态更新

Luna 本身不拥有 issue 的数据模型。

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

它的 API 示例路径：

- `/api/projects`
- `/api/issues`
- `/api/projects/<project>/wiki`

当配置为 `tracker: asahi` 时，Luna 会调用 Asahi 的 API 来发现并更新工作。

## 一个实用判断标准

如果问题是关于**“从哪里读取/更新任务”**，那属于 Asahi。

如果问题是关于**“如何并发跑多个任务、如何重试和限制并发”**，那属于 Luna。

## 再补一条

Luna 也可以使用 GitHub Project 或 Linear tracker，在这些模式下不需要 Asahi。
