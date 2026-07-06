import whisper
from app.services.ai_service import analyze_text

try:
    model = whisper.load_model("base")
    print("Whisper model loaded successfully.")
except Exception as e:
    print("WHISPER LOAD ERROR:", repr(e))
    model = None


def transcribe_audio(file_path: str):
    if model is None:
        raise Exception("Whisper model is not loaded properly. Please install ffmpeg and openai-whisper.")

    try:
        result = model.transcribe(file_path)
        return result["text"]
    except Exception as e:
        print("TRANSCRIBE ERROR:", repr(e))
        raise Exception(f"Audio transcription failed: {str(e)}")


def analyze_voice(file_path: str):
    text = transcribe_audio(file_path)

    if not text.strip():
        raise Exception("No speech detected in audio.")

    analysis = analyze_text(text)
    analysis["transcribed_text"] = text
    return analysis