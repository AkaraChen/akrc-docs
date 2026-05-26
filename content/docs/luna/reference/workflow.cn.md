---
title: WORKFLOW.md 参考
---

`WORKFLOW.md` 是 Luna 的主配置文件。Luna 用它决定从哪里取任务、怎么调度、在哪里创建工作区，以及用什么命令启动 agent。

这个文件有两部分：

- **front matter**：顶部的 YAML 配置。
- **prompt body**：YAML 后面的正文，会作为指令交给 agent。

## 最小 Asahi 配置

下面是一个适合本地试用的配置起点：

```yaml
---
tracker:
  kind: asahi
  db: ./asahi.db
  port: 49305

polling:
  interval_ms: 30000

workspace:
  root: ./.luna/workspaces

hooks:
  timeout_ms: 60000

scheduler:
  max_concurrent: 4
  max_turns: 20
  retry_backoff_ms: 300000

runner:
  kind: codex
  command: codex app-server
  approval_policy: never
  thread_sandbox: danger-full-access
  turn_sandbox_policy:
    type: dangerFullAccess
---
# Luna 工作流

你是一个自动化编码代理。
```

第一次使用时，建议先把 `scheduler.max_concurrent` 调低到 `1` 或 `2`。等任务循环稳定后，再逐步提高并发。

## 常改的配置

- `tracker`：任务来源。决定 Luna 连接 Asahi、GitHub Project 还是 Linear。
- `runner`：agent 启动方式。决定执行哪个命令，以及使用什么权限和沙箱策略。
- `scheduler`：调度规则。决定并发、最大轮次、失败后的重试间隔。
- `polling`：轮询频率。决定 Luna 多久检查一次 tracker。
- `workspace`：工作区位置。决定每个任务的临时目录放在哪里。
- `hooks`：生命周期钩子。用于在任务前后接入额外脚本或限制超时。

## 这些配置为什么重要

- `tracker` 配错，Luna 可能一直找不到任务。
- `scheduler` 太激进，可能让太多 agent 同时改代码。
- `runner` 配错，agent 可能无法启动，或者权限不符合预期。
- `workspace` 路径不合理，会让任务产物难以检查和清理。

## 从 Asahi 切到 GitHub Project

通常只需要先改 `tracker`：

```yaml
tracker:
  kind: github_project
  owner: your-org
  project_number: 12
```

`scheduler`、`runner`、`workspace` 通常可以继续沿用。切换后要重点检查状态名是否和 GitHub Project 里的看板状态一致。

## 修改后的检查

每次改完 `WORKFLOW.md`，建议做这几件事：

1. 确认 YAML 语法正确。
2. 确认 tracker 的状态名和真实看板一致。
3. 用低并发启动一次 `luna`。
4. 观察是否能连接 tracker、发现任务、创建工作区、写回状态。
