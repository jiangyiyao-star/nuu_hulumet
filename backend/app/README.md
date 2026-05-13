# `backend/app/` — FastAPI 应用包

Uvicorn 入口模块 **`main.py`** 所在位置，挂载中间件、路由与生命周期逻辑。

## 本目录内文件 / 子目录

| 路径 | 作用 |
|------|------|
| `__init__.py` | 将 `app` 标记为 Python 包。 |
| `main.py` | 创建 `FastAPI` 实例、配置 CORS、注册路由；启动时将**项目根**加入 `sys.path` 以导入 `ai`。 |
| `core/` | 配置、常量等横切关注点（见 `core/README.md`）。 |
| `api/` | HTTP 路由组织（见 `api/README.md`）。 |
