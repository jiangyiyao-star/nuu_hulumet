# `ai/` — 共享 AI 调用模块

与 **FastAPI 后端**、**命令行脚本** 解耦的 Python 包：封装对外部模型服务（如 OpenAI 兼容接口）或后续本地推理的调用逻辑。  
`backend/app/main.py` 会将**项目根目录**加入 `sys.path`，以便 `import ai`。

## 本目录内文件

| 文件 / 子目录 | 作用 |
|---------------|------|
| `__init__.py` | 将 `ai` 标记为 Python 包；可在此导出对外 API。 |
| `providers/` | 具体厂商或协议的客户端实现（见该子目录下 `README.md`）。 |

## 使用方式

- 在后端路由或服务层：`from ai.providers...` 调用。
- 在 `scripts/` 下脚本：将项目根加入 `sys.path` 或从 `backend` 环境运行，再 `import ai`。
