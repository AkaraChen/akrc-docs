---
title: WORKFLOW.md 参考
---

# WORKFLOW.md 参考

`WORKFLOW.md` 是 Luna 大多数行为决策的来源。

它由两部分组成：

- front matter（YAML 配置）
- prompt body（发送给 agent 的指令）

## 最小 Asahi 配置模板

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

## 适合新手的关键配置

- `tracker`：任务来源配置
- `runner`：代理命令与限制
- `scheduler`：并发与重试
- `polling`：轮询频率
- `workspace`：临时 clone/checkout 创建位置
- `hooks`：任务生命周期周边的可选钩子

## 为什么它们重要

- 错误的调度设置可能导致系统过载。
- 错误的 tracker 设置会造成长期无任务。
- 错误的 runner 配置可能破坏沙箱行为。

## 从 Asahi 切到 GitHub Project

仅需修改核心字段：

```yaml
tracker:
  kind: github_project
  owner: your-org
  project_number: 12
```

`scheduler` 和 `runner` 通常可基本保持不变。

## 维护习惯

- 保持 `tracker` 的状态名和看板真实状态一致。
- 修改 `WORKFLOW.md` 后先验证语法再提交。
- 如果开启热重载，重启通常自动完成；但首轮运行仍建议执行一次完整验证。
