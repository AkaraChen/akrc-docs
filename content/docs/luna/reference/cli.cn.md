---
title: 命令参考
---

Luna 的日常命令很少。大多数时候，你只需要先初始化一次，然后长期运行 `luna`。

## `luna init`

在当前仓库里生成 Luna 需要的配置。

```bash
luna init
```

首次接入一个项目时，在仓库根目录执行它。命令会按提示询问 tracker、凭证和运行方式，并生成或更新：

- `WORKFLOW.md`
- `.env.luna`
- Luna 运行时目录相关的 `.gitignore` 配置

如果你选择 Asahi，初始化后可以直接进入本地试用流程。如果选择 GitHub Project 或 Linear，需要确认 `.env.luna` 里的 token 和权限可用。

## `luna`

启动 Luna 的编排循环。

```bash
luna
```

启动后，Luna 会持续工作：

- 连接或启动配置好的 tracker。
- 轮询可执行任务。
- 为任务创建工作区。
- 启动 runner 和 agent。
- 把进展、结果或失败原因写回 tracker。

通常不需要再手动执行其他 Luna 命令。需要停止时，在终端里按 `Ctrl+C`。
