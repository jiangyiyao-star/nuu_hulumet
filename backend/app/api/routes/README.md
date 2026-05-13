# `backend/app/api/routes/` — 路由模块

每个文件一组相关端点，保持 **单一职责**，便于测试与合并冲突管理。

## 本目录内文件

| 文件 | 作用 |
|------|------|
| `__init__.py` | 包标识。 |
| `health.py` | 健康检查：`GET /api/health`（或等价路径，取决于 `main.py` 中的前缀组合）。 |
| `ai_demo.py` | AI 联调占位：`GET /api/ai/ping`、`POST /api/ai/echo`；验证后端与 `ai` 包导入链路，后续可替换为真实推理/LLM 接口。 |

在 `app/main.py` 中通过 `app.include_router(..., prefix="/api")` 挂载；各 `APIRouter` 可再带子前缀（如 `/health`、`/ai`）。
