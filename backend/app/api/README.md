# `backend/app/api/` — API 层组织

按模块拆分 **路由子包**，由 `app/main.py` 统一 `include_router`。

## 本目录内文件 / 子目录

| 路径 | 作用 |
|------|------|
| `__init__.py` | 包标识。 |
| `routes/` | 具体路由模块（健康检查、AI 演示等），见 `routes/README.md`。 |

新增业务域时，可在 `routes/` 下增加文件（如 `imaging.py`、`tasks.py`），并在 `main.py` 中注册。
