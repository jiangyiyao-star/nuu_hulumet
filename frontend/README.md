# `frontend/` — React 正式前端（Vite + TypeScript）

基于 **Vite** 的 SPA，包含肛瘘 AI 辅助诊断相关页面与路由；开发时通过 **`vite.config.ts` 中的 proxy** 将 `/api` 转发到后端（默认 `http://127.0.0.1:8000`）。

## 本目录内主要文件 / 子目录

| 路径 | 作用 |
|------|------|
| `package.json` | 依赖与脚本：`dev` / `build` / `lint` / `preview`。 |
| `vite.config.ts` | Vite 配置：React 插件、`/api` 开发代理。 |
| `tsconfig*.json` | TypeScript 编译选项（应用与 Node 工具链拆分）。 |
| `eslint.config.js` | ESLint 扁平配置。 |
| `index.html` | SPA 入口 HTML，挂载根节点供 Vite 注入脚本。 |
| `public/` | 不经打包处理的静态资源（见 `public/README.md`）。 |
| `src/` | 应用源码（见 `src/README.md`）。 |

## 常用命令

```bash
npm install
npm run dev
npm run build
```

## Vite 模板说明（ESLint 进阶）

若需开启更严格的 TypeScript ESLint 规则，可参考 [Vite 官方模板文档](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) 中关于 `typescript-eslint` 的说明，在 `eslint.config.js` 中扩展配置。
