from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/ai", tags=["ai"])


class EchoBody(BaseModel):
    text: str = ""


@router.get("/ping")
def ai_ping():
    """Wiring check: backend can import the shared `ai` package."""
    return {"ai_module": "imported", "note": "Replace with real inference or LLM routes."}


@router.post("/echo")
def ai_echo(body: EchoBody):
    """Placeholder until real AI endpoints are implemented."""
    return {"echo": body.text}
