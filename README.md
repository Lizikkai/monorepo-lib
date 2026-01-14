# monorepo-vue

一个可扩展的 monorepo 目录骨架（pnpm workspaces），面向 Vue 应用 + 共享包。

## 目录结构

- `apps/`：可运行的应用（Web、Admin、H5 等）
- `packages/`：可复用的业务/组件/工具包
- `tooling/`：复用的工程化配置（eslint、prettier、tsconfig 等）

## 快速开始

1. 安装依赖：

```bash
pnpm install
```

2. 后续你可以在 `apps/web` 里用 Vite 创建 Vue 应用：

```bash
pnpm create vite apps/web -- --template vue-ts
pnpm -C apps/web install
pnpm -C apps/web dev
```

> 当前仓库只提供结构骨架与示例包，避免一次性生成大量脚手架文件。
