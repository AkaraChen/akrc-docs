---
title: 常见问题
---



## 我完全不理解 coding agent 开发

你可以这样理解：

- 你是项目负责人。
- Luna 是运营经理。
- Agent 是它临时派出的开发者。

你定义任务和约束，agent 在约束内反复执行。

## 为什么我的任务一直不开始？

- tracker 的活动状态可能配置错了。
- 任务本身可能已经是终态。
- 外部 tracker 的 `.env.luna`/鉴权配置有问题。

先检查 `WORKFLOW.md`：

- 是否选对 tracker。
- 状态名是否与 tracker 上真实状态一致。
- 凭证是否有效。

若配置无误，重启 `luna` 并观察启动输出：

- 已建立 tracker 连接
- 已创建 workspace
- 至少一个任务出现了状态更新

## Luna 和 Asahi 可以分开部署吗？

可以。把 `WORKFLOW.md` 中的 `tracker.endpoint` 指向远端 Asahi，即可脱离本地数据库模式运行。

## Luna 会取代 code review 吗？

不会。Luna 只是自动化改动和更新，人工评审和 PR 合并仍然是必须流程。
