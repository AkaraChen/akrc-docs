---
title: Luna 文档
---



本文档面向刚接触 **coding agent 开发** 的读者编写。

Luna 是一个持续运行的编排器，Asahi 是本地工单追踪服务。它们可以协同工作，但不是同一个产品。

## 首次运行三分钟入门

1. 在项目目录执行：

```bash
luna init
```

2. 安装完成后打开生成的 `WORKFLOW.md`，确认所选 tracker 正确。

3. 启动编排器：

```bash
luna
```

如果 Luna 持续运行并持续输出工作空间生命周期日志，说明环境初始化完成。

## 你将学到什么

- 每个组件各自负责什么、什么不负责
- Luna 如何挑选并运行任务
- Asahi 如何存储 Issue 与项目数据
- 如何用最小配置快速开始
- 用户实际会用到哪些启动命令

## 推荐阅读顺序

1. [快速开始](./guide/getting-started)
2. [核心概念：Agent 与工作流](./concepts/agentized-workflow)
3. [Luna 与 Asahi 的区别（重要）](./concepts/luna-vs-asahi)
4. [WORKFLOW 参考](./reference/workflow)
5. [常见问题](./operations/faq)

## 一句关键总结

- **Luna** 运行自动化循环。
- **Asahi** 通过 API 提供 issue 数据（项目、任务、状态、评论）。
- 你也可以使用 **GitHub Project / Linear** 作为 tracker 来源。
