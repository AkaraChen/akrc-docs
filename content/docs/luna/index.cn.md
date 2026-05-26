---
title: Luna 文档
---

Luna 是一个持续运行的 coding agent 编排器。它不会替你定义任务，也不会绕过代码评审；它做的是把「取任务、开工作区、运行 agent、回写进展」这条链路稳定地跑起来。

Asahi 是一个本地 tracker 和数据服务。你可以用它保存项目、issue、状态和评论；也可以不用 Asahi，改接 GitHub Project 或 Linear。

## 三分钟跑起来

在项目根目录执行：

```bash
luna init
```

初始化结束后，打开生成的 `WORKFLOW.md`，确认 `tracker` 选的是你要用的任务来源。

然后启动 Luna：

```bash
luna
```

如果你看到 Luna 持续输出 tracker 轮询、任务选择、工作区创建或状态回写日志，就说明基础链路已经跑通。

## 先读哪些

1. [快速开始](./guide/getting-started)
2. [Asahi 本地模式](./guide/quick-start-asahi)
3. [Luna 与 Asahi 的关系](./concepts/luna-vs-asahi)
4. [WORKFLOW.md 参考](./reference/workflow)
5. [常见问题](./operations/faq)

## 先记住这三件事

- **Luna** 负责运行自动化循环。
- **Asahi** 负责保存和提供 issue 数据。
- **`WORKFLOW.md`** 负责告诉 Luna 用哪个 tracker、怎么调度任务、用什么 runner 执行。
