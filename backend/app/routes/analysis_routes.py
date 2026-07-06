from fastapi import APIRouter, UploadFile, File, HTTPException
import os
from datetime import datetime
from app.schemas.analysis_schema import TextInputSchema
from app.services.ai_service import analyze_text
from app.services.speech_service import analyze_voice
from app.database import analysis_collection

router = APIRouter(prefix="/analysis", tags=["Analysis"])


@router.post("/text")
def text_analysis(payload: TextInputSchema):
    try:
        result = analyze_text(payload.text)

        analysis_doc = {
            "type": "text",
            "user_id": payload.user_id,
            "input_text": result.get("input_text"),
            "sentiment": result.get("sentiment"),
            "sentiment_score": result.get("sentiment_score"),
            "cyberbullying": result.get("cyberbullying"),
            "toxicity_probability": result.get("toxicity_probability"),
            "risk_level": result.get("risk_level"),
            "threat_detected": result.get("threat_detected"),
            "threat_level": result.get("threat_level"),
            "created_at": datetime.utcnow().isoformat()
        }

        analysis_collection.insert_one(analysis_doc)
        return result

    except Exception as e:
        print("TEXT ANALYSIS ERROR:", repr(e))
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/voice")
async def voice_analysis(file: UploadFile = File(...)):
    try:
        file_location = f"temp_{file.filename}"

        with open(file_location, "wb") as f:
            f.write(await file.read())

        result = analyze_voice(file_location)

        if os.path.exists(file_location):
            os.remove(file_location)

        analysis_doc = {
            "type": "voice",
            "transcribed_text": result.get("transcribed_text"),
            "sentiment": result.get("sentiment"),
            "sentiment_score": result.get("sentiment_score"),
            "cyberbullying": result.get("cyberbullying"),
            "toxicity_probability": result.get("toxicity_probability"),
            "risk_level": result.get("risk_level"),
            "threat_detected": result.get("threat_detected"),
            "threat_level": result.get("threat_level"),
            "created_at": datetime.utcnow().isoformat()
        }

        analysis_collection.insert_one(analysis_doc)
        return result

    except Exception as e:
        print("VOICE ANALYSIS ERROR:", repr(e))
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/history")
def get_history():
    try:
        history = []
        for item in analysis_collection.find().sort("_id", -1):
            item["_id"] = str(item["_id"])
            history.append(item)
        return history

    except Exception as e:
        print("HISTORY ERROR:", repr(e))
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/voice")
async def voice_analysis(file: UploadFile = File(...)):
    file_location = None
    try:
        allowed_extensions = [".mp3", ".wav", ".m4a", ".webm"]
        ext = os.path.splitext(file.filename)[1].lower()

        if ext not in allowed_extensions:
            raise HTTPException(status_code=400, detail="Only mp3, wav, m4a, and webm files are allowed.")

        file_location = f"temp_{file.filename}"

        with open(file_location, "wb") as f:
            f.write(await file.read())

        result = analyze_voice(file_location)

        analysis_doc = {
            "type": "voice",
            "transcribed_text": result.get("transcribed_text"),
            "sentiment": result.get("sentiment"),
            "sentiment_score": result.get("sentiment_score"),
            "cyberbullying": result.get("cyberbullying"),
            "toxicity_probability": result.get("toxicity_probability"),
            "risk_level": result.get("risk_level"),
            "threat_detected": result.get("threat_detected"),
            "threat_level": result.get("threat_level"),
            "created_at": datetime.utcnow().isoformat()
        }

        analysis_collection.insert_one(analysis_doc)
        return result

    except HTTPException as he:
        raise he
    except Exception as e:
        print("VOICE ANALYSIS ERROR:", repr(e))
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        if file_location and os.path.exists(file_location):
            os.remove(file_location)