---
title: 命令参考
---



面向终端用户，Luna 的命令故意精简：日常主要会用到两条。

## 1）`luna init`

生成项目工作流文件并把仓库与 tracker 连接起来。

```bash
luna init
```

首次接入时在仓库根目录执行一次，并按提示交互输入。

- 团队使用 Asahi 时，提示中选择 Asahi。
- 使用 GitHub Project 或 Linear 时，按对应 tracker 的提示配置。
- 按需创建 `.env.luna`、`WORKFLOW.md` 与运行时目录。

## 2）`luna`

启动 Luna 的编排循环。

```bash
luna
```

这是“主引擎”。启动后 Luna 会负责：

- 发现或重连 tracker 状态
- 选择可执行任务
- 创建临时工作区
- 执行代理工作流
- 回填进展到配置的系统

通常不需要额外执行别的命令。
