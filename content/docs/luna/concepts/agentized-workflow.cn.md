---
title: Agent 与工作流
---

Luna 的核心不是“让 agent 自己想做什么”，而是把 agent 放进一个明确的工作流里。任务从 tracker 来，规则写在 `WORKFLOW.md` 里，agent 只在这个范围内执行。

## 一次任务会怎样执行

一个典型任务会经历这些阶段：

1. tracker 里出现一个可执行 issue。
2. Luna 轮询 tracker，并判断这个 issue 是否应该被调度。
3. Luna 为任务创建独立工作区。
4. runner 启动 agent，让它根据 `WORKFLOW.md` 和 issue 内容工作。
5. agent 产生改动、说明进度，或报告失败原因。
6. Luna 把结果写回 tracker，并按配置决定是否继续、重试或结束。

这套流程的重点是可追踪。每次执行都应该能回答：任务从哪里来、谁在执行、执行到哪一步、结果写到了哪里。

## `WORKFLOW.md` 的作用

`WORKFLOW.md` 同时包含两类内容：

- YAML 配置：告诉 Luna 用哪个 tracker、怎么调度、用哪个 runner。
- prompt body：告诉 agent 工作时应该遵守哪些规则。

配置影响 Luna 怎么跑；prompt 影响 agent 怎么做事。两者放在同一个文件里，是为了让一个仓库的自动化规则更容易审查和版本管理。

## 为什么要用独立工作区

Luna 会为任务创建单独的工作区，而不是直接在主目录里让多个 agent 同时改代码。这样可以降低几个风险：

- 多个任务互相覆盖改动。
- 失败任务污染主工作区。
- 很难追踪某个改动来自哪个 issue。

工作区不是给人长期编辑的目录。正常流程是让 Luna 和 runner 使用它，人只在排障或 review 时进去检查。

## 人仍然负责什么

Luna 可以自动执行任务，但它不应该取代工程判断。你仍然需要负责：

- 写清楚 issue 和验收标准。
- 维护 `WORKFLOW.md` 里的边界和限制。
- review agent 产生的代码。
- 决定是否合并 PR 或发布改动。

把 Luna 当成一个持续运行的执行层，而不是最终决策者。
