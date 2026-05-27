---
title: 快速开始
---

你不需要先懂 Rust、数据库或 Web 框架。第一次使用 Luna，只要先把一个完整循环跑通：初始化配置，启动 Luna，看它从 tracker 里取任务并创建工作区。

## 先理解这几个词

- **Luna**：持续运行的编排器。
- **tracker**：任务来源，可以是 Asahi、GitHub Project 或 Linear。
- **`.luna`**：Luna 运行时使用的工作区和状态目录。
- **`WORKFLOW.md`**：控制 Luna 行为的配置和 prompt。

简单说：你在 tracker 里维护任务，在 `WORKFLOW.md` 里写规则，Luna 按这些规则启动 agent。

## 初始化项目

在仓库根目录执行：

```bash
luna init
```

这个命令通常只需要在一个仓库里执行一次。它会根据你的选择生成或更新这些文件：

- `WORKFLOW.md`：Luna 的主要配置文件。
- `.env.luna`：可选的运行时凭证和 token。
- `.gitignore`：忽略 Luna 工作区、本地数据库等运行时文件。

初始化完成后，先打开 `WORKFLOW.md` 看一眼，确认 `tracker` 是你想用的任务来源。

## 启动 Luna

```bash
luna
```

启动后，Luna 会持续运行。正常情况下，它会反复做这些事：

1. 读取最近的 `WORKFLOW.md`。
2. 连接配置好的 tracker。
3. 定期检查是否有可执行任务。
4. 为选中的任务创建独立工作区。
5. 启动一次 agent 会话。
6. 把进展、结果或失败原因写回 tracker。
7. 按配置重试、限流，并清理已完成的工作区。

## 第一次建议这样跑

- 先用默认 runner 配置。
- 把 `max_concurrent` 设为 `1` 或 `2`。
- tracker 先选 Asahi，本地试起来最少依赖。
- 日常先只用两条命令：`luna init` 和 `luna`。

## 怎么判断跑通了

看到下面这些现象，基本就说明基础链路正常：

- `luna` 启动后没有立即退出。
- 控制台里出现 tracker 连接或轮询日志。
- 控制台里出现任务选择、工作区创建或状态更新日志。
- `.luna/workspaces/` 下出现新的任务目录。
- tracker 里的 issue 有评论、状态或进度更新。

如果日志很多，先不用逐行理解。第一次只看 Luna 是否能持续运行、是否能找到任务、是否能写回结果。

## 常见误区

- 在错误目录运行命令，导致 Luna 找不到 `WORKFLOW.md`。
- 以为 Asahi 的能力在 GitHub Project 或 Linear 模式下也都会存在。
- 手动改 `.luna/workspaces` 里的运行时文件。
- 以为 Luna 生成的改动可以跳过人工 review 和 PR 流程。

下一步可以读：[Asahi 本地模式](/cn/luna/guide/quick-start-asahi)。
