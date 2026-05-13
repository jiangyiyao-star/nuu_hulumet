# `backend/` — FastAPI 后端服务

提供 Web API（健康检查、业务接口占位、后续上传影像/任务状态等），并与项目根目录下的 **`ai/`** 包集成。

## 本目录内文件 / 子目录

| 路径 | 作用 |
|------|------|
| `requirements.txt` | Python 依赖（FastAPI、Uvicorn、Pydantic Settings、httpx 等）。 |
| `.env.example` | 环境变量示例：CORS、可选 OpenAI 兼容接口配置。 |
| `.venv/`（本地生成） | 虚拟环境目录；勿提交，见根目录 `.gitignore`。 |
| `app/` | 应用代码包（见 `app/README.md`）。 |

## 本地运行（示例）

在 `backend` 目录激活虚拟环境后：

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API 默认带 `/api` 前缀（如 `/api/health`）。前端 `vite` 已将 `/api` 代理到本服务。
