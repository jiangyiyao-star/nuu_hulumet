# `frontend/src/assets/` — 打包型静态资源

由 Vite 在构建时处理：可生成带 **内容哈希** 的文件名，便于长期缓存；在代码中通过 `import` 引用。

## 本目录内文件（随项目演进）

| 文件 | 作用 |
|------|------|
| `react.svg` | Vite 模板中的 React Logo 示例图。 |
| `vite.svg` | Vite Logo 示例图。 |
| `hero.png`（若存在） | 模板演示用位图；业务中可替换为产品示意图等。 |

与 `public/` 的区别：此处资源适合 **组件内 import**；`public/` 适合需固定 URL 的文件。
