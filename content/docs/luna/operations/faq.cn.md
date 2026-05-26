---
title: 常见问题
---

## 我完全不理解 coding agent 开发，应该怎么理解 Luna？

可以先这样分工：

- 你负责写清楚任务和验收标准。
- tracker 负责保存任务和状态。
- Luna 负责把任务交给 agent 执行。
- agent 负责在工作区里尝试完成任务。

Luna 不是一个会自己决定产品方向的系统。它只是把你已经定义好的任务，按规则交给 agent 跑起来。

## 为什么我的任务一直不开始？

先看三件事：

1. Luna 是否读到了正确的 `WORKFLOW.md`。
2. tracker 里是否真的有可执行状态的任务。
3. `.env.luna` 里的 token 或鉴权配置是否有效。

常见原因包括：

- 在错误目录启动 `luna`。
- `WORKFLOW.md` 里的状态名和 tracker 真实状态不一致。
- issue 已经处在 `Done` 这类终态。
- GitHub Project 或 Linear token 没有足够权限。
- Asahi 服务没有启动，或端口和配置不一致。

如果配置看起来没问题，重启 `luna`，观察启动日志里是否出现 tracker 连接、任务轮询和工作区创建记录。

## Luna 和 Asahi 可以分开部署吗？

可以。把 `WORKFLOW.md` 里的 `tracker.endpoint` 指向远端 Asahi 服务即可。

这种方式适合团队共用同一个 Asahi 服务，或者需要把 tracker 数据放在固定机器上维护的场景。

## Luna 会取代 code review 吗？

不会。Luna 可以自动执行任务、提交进展和整理结果，但代码是否正确、是否符合项目标准，仍然需要人工 review。

建议把 Luna 产出的改动当作普通开发者提交的改动处理：跑测试，读 diff，必要时要求返工，再决定是否合并。

## 可以直接改 `.luna/workspaces` 里的文件吗？

排障时可以看，但不建议把它当成日常开发目录。这里的内容是 Luna 为任务创建的运行时工作区，可能会被清理、重试或重新创建。

如果你需要保留某个结果，应该通过正常的 PR、patch 或 review 流程处理。
