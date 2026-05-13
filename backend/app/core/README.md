# `backend/app/core/` — 核心配置

集中管理 **环境变量驱动的设置**，避免在路由里散落 `os.getenv`。

## 本目录内文件

| 文件 | 作用 |
|------|------|
| `__init__.py` | 包标识。 |
| `config.py` | `pydantic-settings` 的 `Settings`：应用标题、CORS 来源列表、可选 `OPENAI_*` 等；支持从 `.env` 加载。 |

路由或服务层通过 `from app.core.config import settings` 使用。
