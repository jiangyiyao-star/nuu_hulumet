# `ai/providers/` — AI 提供商 / 协议实现

放置 **按供应商或协议划分** 的客户端类，供 `ai` 包上层或 `backend` 直接引用。

## 本目录内文件

| 文件 | 作用 |
|------|------|
| `__init__.py` | 包标识；可按需导出公共客户端。 |
| `base.py` | 抽象基类 `BaseAIClient` 与异常类型 `AIProviderError`，统一错误语义。 |
| `openai_compatible.py` | **OpenAI 兼容** Chat Completions HTTP 调用（`httpx` 异步）；通过环境变量配置 `OPENAI_API_BASE`、`OPENAI_API_KEY`、`OPENAI_MODEL`。 |

后续可在此增加：本地 HTTP 推理服务、Azure OpenAI、国内大模型兼容接口等，各自独立文件，避免单文件膨胀。
