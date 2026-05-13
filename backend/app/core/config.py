from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    api_title: str = "NNunet Hulumed API"
    cors_origins: str = "http://127.0.0.1:5173,http://localhost:5173"

    # Optional: keys for AI providers (read from environment)
    openai_api_base: str | None = None
    openai_api_key: str | None = None


settings = Settings()
