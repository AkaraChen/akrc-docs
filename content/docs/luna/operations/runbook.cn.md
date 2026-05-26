---
title: 运维手册
---

这页给维护 Luna 的人使用。目标不是解释所有概念，而是在系统异常时快速判断该看哪里。

## 启动前检查

启动前先确认：

- 当前目录是目标仓库。
- `WORKFLOW.md` 存在，并且 tracker 配置指向正确环境。
- `.env.luna` 中需要的 token 已配置。
- 如果使用 Asahi，数据库路径、端口和权限符合预期。

然后运行：

```bash
luna
```

## 建议的安全默认值

新项目或 prompt 还不稳定时，建议先保守运行：

- `scheduler.max_concurrent` 设为 `1` 或 `2`。
- `scheduler.max_turns` 不要设得过高。
- 先让少量任务跑通，再逐步提高并发。

这样更容易定位问题，也能避免多个 agent 同时产生大量难以 review 的改动。

## 日常观察

运行时重点看这些日志：

- Luna 是否成功加载 `WORKFLOW.md`。
- tracker 是否连接成功。
- 轮询时是否发现候选任务。
- 是否创建了 `.luna/workspaces/...`。
- 是否向 tracker 写回评论、状态或失败原因。

如果日志里一直没有候选任务，优先检查 tracker 状态名和鉴权。

如果任务能选中但 agent 没有启动，优先检查 `runner` 配置。

## Asahi 数据库

本地 Asahi 默认使用项目内数据库，例如：

```text
./asahi.db
```

交接项目时，确认数据库文件是否需要备份、是否应该纳入部署流程，以及当前用户是否有读写权限。

## 紧急停止

在运行 Luna 的终端按：

```bash
Ctrl+C
```

Luna 会向当前 worker 发送停止信号。停止后可以检查对应工作区、tracker 评论和日志，再决定是重启、重试还是人工接管。

## 迁移文档时要带哪些文件

如果只迁移文档内容，至少保留这些目录：

- `docs/index.md`
- `docs/guide/*`
- `docs/concepts/*`
- `docs/reference/*`
- `docs/operations/*`
