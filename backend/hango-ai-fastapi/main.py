"""
HANGO AI Microservice (Python FastAPI)
--------------------------------------
Cung cap cac endpoint AI cho he thong hoc tieng Han HANGO:
- GET  /health                   : Kiem tra trang thai microservice & ket noi Gemini
- POST /ai/chat                  : Hoi thoai tinh huong tieng Han (AI Roleplay)
- POST /ai/ssem                  : Tro ly hoc tap AI 쌤 (che do guide & practice)
- POST /ai/smart-goals           : Goi y muc tieu SMART theo tien do & Pomodoro
- POST /ai/pronunciation/score   : Cham diem do tuong dong phat am am tiet tieng Han
"""

from __future__ import annotations

import json
import os
import re
from difflib import SequenceMatcher
from pathlib import Path
from typing import Any, Literal

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Nap bien moi truong tu file .env.local o thu muc goc du an (neu co)
ROOT_ENV_LOCAL = Path(__file__).resolve().parents[2] / ".env.local"
if ROOT_ENV_LOCAL.exists():
    load_dotenv(dotenv_path=ROOT_ENV_LOCAL)
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.1-flash-lite").strip() or "gemini-3.1-flash-lite"
GEMINI_ENDPOINT = (
    f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent"
)

app = FastAPI(
    title="HANGO AI Microservice (Python FastAPI)",
    description="Microservice AI su dung Python FastAPI + Google Gemini API cho do an HANGO.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5080",
        "http://127.0.0.1:5080",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Pydantic Schemas
# ---------------------------------------------------------------------------
class ChatHistoryItem(BaseModel):
    role: str = "user"
    text: str = ""


class RoleplayChatRequest(BaseModel):
    scenario: str = "cafe"
    scenarioTitle: str | None = None
    aiRole: str | None = None
    userMessage: str = Field(..., min_length=1)
    history: list[ChatHistoryItem] = Field(default_factory=list)
    learnerLevel: str = "Sơ cấp"
    language: str = "vi"


class AiSsemRequest(BaseModel):
    mode: Literal["guide", "practice"] = "guide"
    message: str = Field(..., min_length=1)
    context: dict[str, Any] = Field(default_factory=dict)
    history: list[ChatHistoryItem] = Field(default_factory=list)
    language: str = "vi"


LANGUAGE_NAMES = {
    "vi": "Vietnamese",
    "en": "English",
    "ko": "Korean",
    "ja": "Japanese",
    "zh": "Simplified Chinese",
}


class SmartGoalsRequest(BaseModel):
    lessonTitle: str = "Buổi học hiện tại"
    stageName: str = "Lộ trình HANGO"
    progressPercent: int = 0
    dueFlashcardsCount: int = 0
    targetSessions: int = 1
    weakPoints: list[str] = Field(default_factory=list)


class PronunciationScoreRequest(BaseModel):
    targetText: str = Field(..., min_length=1)
    spokenText: str = ""


# ---------------------------------------------------------------------------
# Gemini Helper
# ---------------------------------------------------------------------------
def _extract_json_object(raw_text: str) -> dict[str, Any] | None:
    cleaned = raw_text.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    try:
        parsed = json.loads(cleaned)
        return parsed if isinstance(parsed, dict) else None
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", cleaned)
        if not match:
            return None
        try:
            parsed = json.loads(match.group(0))
            return parsed if isinstance(parsed, dict) else None
        except json.JSONDecodeError:
            return None


async def _call_gemini_json(system_prompt: str, user_prompt: str, temperature: float = 0.6) -> dict[str, Any] | None:
    if not GEMINI_API_KEY:
        return None

    payload = {
        "system_instruction": {"parts": [{"text": system_prompt}]},
        "contents": [{"role": "user", "parts": [{"text": user_prompt}]}],
        "generationConfig": {
            "temperature": temperature,
            "responseMimeType": "application/json",
        },
    }

    try:
        async with httpx.AsyncClient(timeout=12.0) as client:
            res = await client.post(
                f"{GEMINI_ENDPOINT}?key={GEMINI_API_KEY}",
                json=payload,
                headers={"Content-Type": "application/json"},
            )
            if res.status_code != 200:
                return None
            data = res.json()
            candidates = data.get("candidates") or []
            if not candidates:
                return None
            parts = candidates[0].get("content", {}).get("parts", [])
            text = "".join(p.get("text", "") for p in parts if isinstance(p, dict))
            return _extract_json_object(text)
    except Exception:
        return None


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------
@app.get("/health")
async def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "service": "HANGO AI Microservice (Python FastAPI)",
        "model": GEMINI_MODEL,
        "geminiConfigured": bool(GEMINI_API_KEY),
    }


@app.post("/ai/chat")
async def roleplay_chat(req: RoleplayChatRequest) -> dict[str, Any]:
    target_lang = LANGUAGE_NAMES.get((req.language or "vi").lower(), "Vietnamese")
    history_lines = "\n".join(
        f"- {item.role}: {item.text}" for item in req.history[-6:] if item.text.strip()
    )
    system_prompt = (
        "Bạn là giáo viên & bạn luyện hội thoại tiếng Hàn tự nhiên trong ứng dụng HANGO.\n"
        f"Tình huống: {req.scenarioTitle or req.scenario}. Vai của bạn: {req.aiRole or 'Người bản xứ thân thiện'}.\n"
        f"Trình độ học viên: {req.learnerLevel}.\n"
        f"Ngôn ngữ giải thích/dịch nghĩa cho học viên: {target_lang}.\n"
        "Trả lời BẰNG JSON hợp lệ (không bọc markdown) gồm đúng các trường:\n"
        "{\n"
        '  "reply": "Câu trả lời tiếng Hàn tự nhiên, ngắn gọn 1-2 câu",\n'
        f'  "translation": "Bản dịch bằng {target_lang} sát nghĩa",\n'
        '  "romanization": "Phiên âm tiếng Hàn dễ đọc",\n'
        f'  "grammarTip": "Nhận xét/sửa lỗi ngắn bằng {target_lang} (hoặc khen nếu học viên nói đúng)",\n'
        '  "suggestions": ["Gợi ý đáp lại 1 (tiếng Hàn)", "Gợi ý đáp lại 2 (tiếng Hàn)"]\n'
        "}"
    )
    user_prompt = (
        f"Lịch sử gần đây:\n{history_lines or '(Chưa có)'}\n\n"
        f"Học viên vừa nói: {req.userMessage}"
    )

    ai_json = await _call_gemini_json(system_prompt, user_prompt, temperature=0.7)
    if ai_json and isinstance(ai_json.get("reply"), str):
        return {
            "ok": True,
            "source": "fastapi-gemini",
            "model": GEMINI_MODEL,
            "reply": ai_json.get("reply", ""),
            "translation": ai_json.get("translation", ""),
            "romanization": ai_json.get("romanization", ""),
            "grammarTip": ai_json.get("grammarTip", ""),
            "suggestions": ai_json.get("suggestions", [])[:3]
            if isinstance(ai_json.get("suggestions"), list)
            else [],
        }

    return {
        "ok": False,
        "source": "fastapi-fallback",
        "reply": "네, 잘 들었어요! 조금 더 자세히 말씀해 주실 수 있어요?",
        "translation": "Vâng, tôi nghe rõ rồi! Bạn có thể nói chi tiết hơn một chút được không?",
        "romanization": "Ne, jal deul-eosseoyo! Jogeum deo jasehi malsseumhae jusil su isseoyo?",
        "grammarTip": "Gợi ý: Bạn có thể thêm đuôi câu lịch sự -아/어요 hoặc -(으)세요.",
        "suggestions": ["네, 알겠습니다.", "다시 한번 말씀해 주세요."],
    }


@app.post("/ai/ssem")
async def ai_ssem(req: AiSsemRequest) -> dict[str, Any]:
    target_lang = LANGUAGE_NAMES.get((req.language or "vi").lower(), "Vietnamese")
    context_json = json.dumps(req.context, ensure_ascii=False)
    history_lines = "\n".join(
        f"- {item.role}: {item.text}" for item in req.history[-6:] if item.text.strip()
    )

    role_rules = (
        "Vai trò: Hướng dẫn sử dụng HANGO (Pomodoro 25p = +100 XP, đạt >=80% bài kiểm tra để chốt buổi, ôn Flashcard SRS)."
        if req.mode == "guide"
        else f"Vai trò: Gia sư luyện tiếng Hàn bám sát bài học hiện tại, sửa tối đa 1-2 lỗi trọng tâm và giải thích ngắn gọn bằng {target_lang}."
    )

    system_prompt = (
        "Bạn là AI 쌤 — trợ lý học tập thân thiện của ứng dụng HANGO.\n"
        f"{role_rules}\n"
        f"Ngôn ngữ trả lời bắt buộc cho text, steps, actions[].label: {target_lang}.\n"
        f"Ngữ cảnh học viên: {context_json}\n"
        "Chỉ trả về JSON hợp lệ theo cấu trúc:\n"
        "{\n"
        f'  "text": "Câu trả lời bằng {target_lang} ngắn gọn, rõ ràng",\n'
        '  "steps": ["Bước 1", "Bước 2"],\n'
        '  "actions": [\n'
        '    {"id": "act-1", "label": "Nhãn nút", "actionType": "start_pomodoro | open_quiz | open_flashcard | practice_vowels | save_flashcard", "payload": ""}\n'
        "  ]\n"
        "}"
    )
    user_prompt = f"Lịch sử:\n{history_lines or '(Mới)'}\n\nTin nhắn học viên: {req.message}"

    ai_json = await _call_gemini_json(system_prompt, user_prompt, temperature=0.5)
    if ai_json and isinstance(ai_json.get("text"), str):
        return {
            "ok": True,
            "source": "fastapi-gemini",
            "model": GEMINI_MODEL,
            "text": ai_json["text"],
            "steps": ai_json.get("steps") if isinstance(ai_json.get("steps"), list) else [],
            "actions": ai_json.get("actions", [])[:3]
            if isinstance(ai_json.get("actions"), list)
            else [],
        }

    return {
        "ok": False,
        "source": "fastapi-fallback",
        "text": "AI 쌤 đã ghi nhận câu hỏi của bạn. Hãy bật 1 phiên Pomodoro 25 phút và ôn nhanh thẻ Flashcard đến hạn nhé!",
        "steps": [
            "Bật Pomodoro 25 phút để tập trung (+100 XP).",
            "Ôn Flashcard SRS rồi làm bài kiểm tra đạt ≥ 80%.",
        ],
        "actions": [
            {"id": "pomo", "label": "Bật Pomodoro 25p", "actionType": "start_pomodoro", "payload": "25"},
            {"id": "fc", "label": "Ôn Flashcard SRS", "actionType": "open_flashcard", "payload": ""},
        ],
    }


@app.post("/ai/smart-goals")
async def smart_goals(req: SmartGoalsRequest) -> dict[str, Any]:
    system_prompt = (
        "Bạn là cố vấn học tập SMART của HANGO. Hãy tạo đúng 3 mục tiêu học tiếng Hàn ngắn gọn, "
        "khả thi trong thời lượng Pomodoro yêu cầu.\n"
        "Chỉ trả về JSON hợp lệ:\n"
        "{\n"
        '  "goals": [\n'
        '    {"title": "Tiêu đề ngắn", "estimatedMinutes": 15, "reason": "Lý do ngắn gọn", "category": "lesson | flashcard | quiz"}\n'
        "  ]\n"
        "}"
    )
    user_prompt = (
        f"Chặng: {req.stageName} | Buổi học: {req.lessonTitle} | Tiến độ: {req.progressPercent}% | "
        f"Thẻ SRS đến hạn: {req.dueFlashcardsCount} | Số phiên Pomodoro dự kiến: {req.targetSessions} "
        f"({req.targetSessions * 25} phút) | Điểm yếu: {', '.join(req.weakPoints) or 'Chưa ghi nhận'}"
    )

    ai_json = await _call_gemini_json(system_prompt, user_prompt, temperature=0.5)
    if ai_json and isinstance(ai_json.get("goals"), list) and len(ai_json["goals"]) > 0:
        return {
            "ok": True,
            "source": "fastapi-gemini",
            "model": GEMINI_MODEL,
            "goals": ai_json["goals"][:3],
        }

    # Rule-based fallback
    goals = [
        {
            "title": f"Hoàn thành nội dung chính — {req.lessonTitle}",
            "estimatedMinutes": 15,
            "reason": f"Tiến độ buổi học hiện tại là {req.progressPercent}%.",
            "category": "lesson",
        },
        {
            "title": f"Ôn {max(req.dueFlashcardsCount, 10)} thẻ Flashcard SRS",
            "estimatedMinutes": 10,
            "reason": "Củng cố trí nhớ dài hạn trước khi làm bài kiểm tra.",
            "category": "flashcard",
        },
        {
            "title": f"Đạt ≥ 80% bài kiểm tra cuối buổi — {req.lessonTitle}",
            "estimatedMinutes": 10,
            "reason": "Chốt hoàn thành buổi học và mở khóa buổi tiếp theo.",
            "category": "quiz",
        },
    ]
    return {"ok": True, "source": "fastapi-rule-fallback", "goals": goals}


@app.post("/ai/pronunciation/score")
async def score_pronunciation(req: PronunciationScoreRequest) -> dict[str, Any]:
    def _clean(s: str) -> str:
        return re.sub(r"[^가-힣0-9a-zA-Z]", "", s).strip()

    target = _clean(req.targetText)
    spoken = _clean(req.spokenText)
    if not target or not spoken:
        return {
            "score": 0,
            "matchedSyllables": 0,
            "totalSyllables": len(target),
            "feedback": "Chưa nhận diện được giọng nói tiếng Hàn. Hãy thử đọc rõ và chậm hơn.",
            "source": "fastapi-nlp",
        }

    ratio = SequenceMatcher(None, target, spoken).ratio()
    score = round(ratio * 100)
    matched = sum(1 for ch in target if ch in spoken)

    if score >= 85:
        feedback = "Phát âm rất tự nhiên và rõ ràng! Tiếp tục giữ phong độ nhé."
    elif score >= 65:
        feedback = "Khá tốt! Chú ý phát âm rõ hơn các âm cuối (받침) và ngắt nhịp."
    else:
        feedback = "Cần luyện thêm một chút. Hãy nghe lại mẫu và đọc chậm từng âm tiết."

    return {
        "score": score,
        "matchedSyllables": matched,
        "totalSyllables": len(target),
        "feedback": feedback,
        "source": "fastapi-nlp",
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=False)
