---
title: 运维手册
---



本页用于帮助维护者保持系统稳定。

## 启动顺序

1. 确认 `WORKFLOW.md` 与当前环境匹配。
2. 运行：

```bash
luna
```

## Asahi 数据库

- 本地 tracker 默认数据库：`./asahi.db`
- 在项目交接时，注意数据库权限与备份。

## 新手安全默认值

- 初期把并发降低（如 `max_concurrent: 1` 或 `2`）。
- 在 Prompt 稳定前，先保守设置 `max_turns`。

## 日常排障

- 查看 `luna` 控制台日志，确认：
  - tracker 轮询
  - 已选任务列表
  - 状态变更
- 确认工作区按预期创建与清理。

## 紧急停止

- 使用 `Ctrl+C` 停止。
- 当前 worker 会收到停止信号，当前工作区可供人工检查。

## 如果你把文档迁移到其他目录

你只需要以下 markdown 文件：

- `docs/index.md`
- `docs/guide/*`
- `docs/concepts/*`
- `docs/reference/*`
- `docs/operations/*`
