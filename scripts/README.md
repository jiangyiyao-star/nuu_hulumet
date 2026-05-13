# `scripts/` — 独立 Python 脚本

不随 Web 进程常驻运行的 **批处理、数据预处理、nnUNet 命令行封装、离线评测** 等脚本放置于此，避免与 `backend/app` 内请求生命周期耦合。

## 本目录内文件

| 文件 | 作用 |
|------|------|
| `.gitkeep` | 占位文件，确保空目录被 Git 跟踪；有真实脚本后可删除。 |

## 与 `ai/`、`backend` 的关系

- 若脚本需调用大模型 HTTP 封装：可 `import ai`（需将项目根目录加入 `PYTHONPATH` 或使用与后端相同的虚拟环境）。
- 若需调用后端 HTTP API：使用 `requests`/`httpx` 访问本机或部署地址即可。
