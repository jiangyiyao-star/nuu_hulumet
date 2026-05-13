class AIProviderError(RuntimeError):
    """Raised when an upstream AI provider fails or returns an unusable response."""


class BaseAIClient:
    """Subclass for concrete providers (OpenAI-compatible, local HTTP, etc.)."""

    async def complete(self, prompt: str) -> str:  # pragma: no cover - interface
        raise NotImplementedError
