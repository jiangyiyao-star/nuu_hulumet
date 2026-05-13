from __future__ import annotations

import os
from typing import Any

import httpx

from ai.providers.base import AIProviderError, BaseAIClient


class OpenAICompatibleClient(BaseAIClient):
    """Minimal OpenAI-compatible chat call (configure via env in production)."""

    def __init__(self, base_url: str | None = None, api_key: str | None = None) -> None:
        self.base_url = (base_url or os.getenv("OPENAI_API_BASE") or "https://api.openai.com/v1").rstrip("/")
        self.api_key = api_key or os.getenv("OPENAI_API_KEY") or ""

    async def complete(self, prompt: str, model: str | None = None) -> str:
        model = model or os.getenv("OPENAI_MODEL", "gpt-4o-mini")
        if not self.api_key:
            raise AIProviderError("OPENAI_API_KEY is not set")
        url = f"{self.base_url}/chat/completions"
        headers = {"Authorization": f"Bearer {self.api_key}"}
        payload: dict[str, Any] = {
            "model": model,
            "messages": [{"role": "user", "content": prompt}],
        }
        async with httpx.AsyncClient(timeout=60.0) as client:
            r = await client.post(url, json=payload, headers=headers)
        if r.status_code >= 400:
            raise AIProviderError(f"HTTP {r.status_code}: {r.text[:500]}")
        data = r.json()
        try:
            return str(data["choices"][0]["message"]["content"])
        except (KeyError, IndexError, TypeError) as exc:
            raise AIProviderError(f"Unexpected response shape: {data!r}") from exc
