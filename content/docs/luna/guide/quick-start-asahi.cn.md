---
title: Asahi 优先快速开始
---



Asahi 优先是最省事的上手路径。

## 为什么推荐 Asahi 优先

- 不需要额外配置外部 tracker。
- 本地数据与本地状态。
- 非常适合先理解 Luna 的运行循环。

## 按步执行

```bash
luna init
luna
```

初始化完成后，打开工作区目录中的 `WORKFLOW.md`，确认 `tracker` 已选择 Asahi。

然后启动：

```bash
luna
```

## Asahi 状态模型（重点）

- `Backlog`
- `Todo`
- `In Progress`
- `Done`

对于 Luna，默认活跃状态是：

- `Todo`
- `In Progress`

`Done` 是终态。

## 可选：分离运行 Luna 与 Asahi

`luna` 在配置后可自动启动 Asahi，但你也可手动启动 Asahi：

```bash
ROCKET_PORT=49305 asahi
```

然后在 `WORKFLOW.md` 中将 `tracker.endpoint` 指向该 URL。
