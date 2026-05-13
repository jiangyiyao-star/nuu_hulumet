# NNunet Hulumed 项目根目录

本目录为 **肛瘘 / 医学影像 + nnUNet + Web** 相关工程的总根，采用「前端 + 后端 + 共享 AI 模块 + 独立脚本」分层，便于联调与部署。

## 子目录说明

| 目录 | 作用 |
|------|------|
| `frontend/` | 正式前端：Vite + React + TypeScript（肛瘘 AI 工作台界面），开发时通过代理访问后端 `/api`。 |
| `backend/` | FastAPI 后端：REST API、与 `ai/` 包集成、CORS 与配置。 |
| `ai/` | 与 Web 框架无关的 **AI 调用封装**（HTTP/LLM/后续可接本地推理等）。 |
| `scripts/` | **独立 Python 脚本**（批处理、预处理、nnUNet CLI 封装等）。 |

## 根目录常见文件

| 文件 | 作用 |
|------|------|
| `.gitignore` | Git 忽略规则（`node_modules`、`.venv`、`dist`、`.env` 等）。 |

各子目录内另有 **`README.md`**，说明该目录下各文件的职责。
