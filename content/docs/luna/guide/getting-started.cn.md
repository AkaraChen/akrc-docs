---
title: 快速开始（初学者）
---



你不需要懂 Rust、数据库或 Web 框架也能开始使用。你只需要知道运行什么命令，以及你应该看到什么。

## 0）前 30 秒：心智模型

- Luna 不是一次性命令工具，而是持续运行的编排器。
- `.luna` 是执行时的工作区与状态目录。
- `luna` 与 Asahi/Luna trackers 的连接是通过配置，而非隐藏魔法。

请记住：**你通过 `WORKFLOW.md` 控制循环，`luna` 负责启动它。**

## 1）最小化启动

在仓库根目录执行：

```bash
luna init
```

`luna init` 只需要在仓库首次运行时执行一次。

它会生成：

- `WORKFLOW.md`：定义 Luna 的行为
- `.env.luna`：可选运行时 token 配置
- 与 Luna 工作区及本地 Asahi 数据库相关的 `.gitignore` 项

然后启动：

```bash
luna
```

## 2）Luna 运行时会发生什么

执行 `luna` 后会按以下顺序运行：

1. 加载最近的 `WORKFLOW.md`。
2. 启动或连接到你配置的 tracker。
3. 定期轮询 tracker 状态。
4. 挑选可执行任务。
5. 为每个任务创建一个独立工作区。
6. 启动一次代理会话。
7. 将进展与结果回写到 tracker 和工作区日志。
8. 必要时重试，并清理已完成工作区。

## 3）给新手的安全流程

前一周建议采用如下方式：

- 保持 runner 默认配置。
- 设置 `max_concurrent: 1~2`。
- tracker 先用最简单配置（本地 Asahi 通常最容易）。
- 只使用两条命令：
  - `luna init`
  - `luna`

## 4）首次成功运行检查清单

- 已执行 `luna init`
- `.env.luna` 存在（若你使用的 tracker 需要）
- `luna` 启动后有工作空间/任务生命周期日志
- `luna` 保持运行，而不是立即退出
- `.luna/workspaces/` 下出现新目录

如果以上都满足，说明运行是正常的。

## 6）观察 Luna 输出时关注什么

首次运行时，正常输出通常会有：

- `workflow loaded`（或等价的启动确认）
- tracker 发现与轮询日志
- 候选任务选择记录
- 工作区创建记录（`.luna/workspaces/...`）
- 进度更新与完成状态

如果输出信息很多，也没关系。新手先关注上面这些模式。

## 7）新手常见误区

- 在错误目录运行命令（没有 `WORKFLOW.md`）
- 误以为 Asahi 的专有特性在所有 tracker 模式都可用
- 手动直接编辑 `.luna/workspaces` 里的任务文件
- 以为 Luna 会自动产出可直接上线的 PR，不需要人工审核与 PR 流程

## 8）为什么这对初学者也安全

- 你始终控制工作流，而不是代理。
- 你可以随时停止并检查改动。
- Luna 会更新日志并发布评论，方便追踪。

下一步：

- 阅读 [核心概念：Agents 与工作流](./../concepts/agentized-workflow)
