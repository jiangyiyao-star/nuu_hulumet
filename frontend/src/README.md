# `frontend/src/` — 应用源码

React 组件、路由、状态管理与 API 调用层代码的默认根目录。

## 本目录内主要文件 / 子目录

| 路径 | 作用 |
|------|------|
| `main.tsx` | 前端入口：创建 React 根节点并渲染根组件。 |
| `App.tsx` | 根组件：`react-router-dom` 路由表。 |
| `index.css` | 根节点等少量全局覆盖；页面主样式见 `styles/`。 |
| `layout/` | `AppLayout`、`Sidebar` 与导航配置。 |
| `pages/` | 肛瘘 AI 工作台各业务页面（首页、诊断、手术、报告、培训）。 |
| `styles/` | `fistula-prototype.css`（界面主样式）与 `fistula-training-report.css`（培训/报告补充）。 |
| `assets/` | 由打包器处理的静态资源（见 `assets/README.md`）。 |

## 应用路由

| 路径 | 页面组件 |
|------|----------|
| `/` | `src/pages/HomePage.tsx` |
| `/diagnosis` | `src/pages/DiagnosisPage.tsx` |
| `/surgery` | `src/pages/SurgeryPage.tsx` |
| `/report` | `src/pages/ReportPage.tsx` |
| `/training` | `src/pages/TrainingPage.tsx` |

布局与侧栏：`src/layout/AppLayout.tsx`、`Sidebar.tsx`。全局样式见 `src/styles/` 下上述两个 CSS 文件。

