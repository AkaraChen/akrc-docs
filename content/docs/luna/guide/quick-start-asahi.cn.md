---
title: Asahi 本地模式
---

如果你只是想先体验 Luna，建议从 Asahi 开始。它把 tracker 跑在本地，不需要先配置 GitHub Project、Linear 或额外的线上服务。

## 为什么先用 Asahi

- 配置少，适合第一次验证 Luna 的运行循环。
- 数据保存在本地，方便随时重置和检查。
- Luna 可以直接通过 Asahi API 读取和更新任务。

## 启动步骤

在项目根目录执行：

```bash
luna init
```

初始化时选择 Asahi。完成后打开 `WORKFLOW.md`，确认类似下面的配置存在：

```yaml
tracker:
  kind: asahi
```

然后启动 Luna：

```bash
luna
```

如果 Luna 能连接 Asahi、发现任务并创建 `.luna/workspaces/...` 目录，就说明本地模式已经可用。

## Asahi 的状态

Asahi 默认会用一套简单的 issue 状态：

- `Backlog`
- `Todo`
- `In Progress`
- `Done`

Luna 通常会从 `Todo` 和 `In Progress` 里挑任务执行。`Done` 表示任务已经结束，不会再被继续调度。

如果你改了状态名，要同步更新 `WORKFLOW.md`，否则 Luna 可能找不到可执行任务。

## 单独运行 Asahi

默认情况下，Luna 可以按配置启动或连接 Asahi。你也可以先手动启动 Asahi：

```bash
ROCKET_PORT=49305 asahi
```

然后在 `WORKFLOW.md` 里把 `tracker.endpoint` 指向这个服务地址。这样做适合需要固定端口、单独排查 API，或让多个进程共用同一个 Asahi 服务的场景。
