# monorepo-vue

一个基于 pnpm workspaces 的 Vue monorepo，用于承载多个应用（Web/H5）与共享包（UI/Utils），并内置常用工程化能力（Prettier、Commitlint、Husky）。

## 目录结构

- apps/
  - web/：Web 端示例应用（Vue 3 + Vite）
  - h5/：移动端示例应用（Vue 3 + Vite，支持 px → vw）
- packages/
  - ui/：共享 UI 组件库（示例：Button）
  - utils/：共享工具库（示例：hello）
- tooling/
  - prettier-config/：共享 Prettier 配置
  - commitlint-config/：共享 Commitlint 配置
  - eslint-config/：预留 ESLint 配置

## 环境要求

- Node.js：建议 20+
- pnpm：建议 9+（仓库根 package.json 已声明 packageManager）
- Git：已启用 Husky（需要本机有 Git 环境）

## 安装依赖

```bash
pnpm install
```

## 启动项目

### 启动 Web 应用

```bash
pnpm dev
```

等价于：

```bash
pnpm -C apps/web dev
```

默认端口：9090（见 apps/web/vite.config.ts）。

### 启动 H5 应用（推荐 mobile 模式）

mobile 模式会启用 PostCSS 的 px → vw 转换：

```bash
pnpm -C apps/h5 dev:mobile
```

PC 模式不做单位转换（保留 px）：

```bash
pnpm -C apps/h5 dev:pc
```

默认端口：6002（见 apps/h5/vite.config.ts）。

### 常用命令

```bash
# 构建所有包/应用（会递归执行各 workspace 的 build）
pnpm build

# TS 类型检查
pnpm typecheck

# 代码格式化
pnpm format
pnpm format:check
```

## 共享包（公共组件/工具）怎么用

### 使用 @repo/ui（共享组件库）

目前导出：

- Button

在应用中直接引用：

```ts
import { Button } from '@repo/ui';
```

示例（Vue SFC）：

```vue
<script setup lang="ts">
  import { Button } from '@repo/ui';
</script>

<template>
  <Button type="primary">主要按钮</Button>
</template>
```

说明：

- apps/web 通过 Vite alias 将 @repo/ui 指向 packages/ui/src，开发时无需先构建 dist。
- 若你希望以“产物形式”消费（dist/index.js），可先执行：

```bash
pnpm -C packages/ui build
```

### 使用 @repo/utils（共享工具库）

示例：

```ts
import { hello } from '@repo/utils';

console.log(hello('world'));
```

## H5：px → vw 自动转换

转换开关：

- 仅在 `pnpm -C apps/h5 dev:mobile` / `build:mobile` 下启用
- 设计稿宽度通过 apps/h5/.env.mobile 的 H5_VIEWPORT_WIDTH 配置（默认 375）

注意：

- DevTools 的 Computed 面板经常会把 vw 计算成最终 px 展示，这是正常现象。
- 想确认是否“真的转成 vw”，请在 Elements → Styles 面板看原始规则，或执行 `pnpm -C apps/h5 build:mobile` 后查看 dist/assets/\*.css。

如何让某些选择器不参与转换：

- 给元素加 .ignore-vw 或 .hairlines（在 apps/h5/vite.config.ts 的 selectorBlackList 中配置）。

## 提交信息规范（Commitlint + Husky）

本仓库已启用 Husky 的 commit-msg 钩子：提交时自动执行 commitlint，拦截不符合规范的提交信息。

推荐提交格式：

```
type(scope): subject
```

示例：

- feat(h5): add tabbar
- fix(web): handle button disabled state
- chore(tooling): update prettier rules

如果你刚克隆仓库且 hooks 未生效，确保执行过：

```bash
pnpm install
```

（prepare 会安装 husky hooksPath）。
