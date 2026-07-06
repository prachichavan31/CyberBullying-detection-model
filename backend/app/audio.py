from fastapi import APIRouter, UploadFile, File
import whisper
import os
import subprocess

router = APIRouter()

model = whisper.load_model("base")
@router.post("/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):
    try:
        os.makedirs("uploads", exist_ok=True)

        file_path = f"uploads/{file.filename}"

        # save file
        content = await file.read()
        print("File size:", len(content))

        with open(file_path, "wb") as buffer:
            buffer.write(content)

        print("Saved:", file_path)

        wav_path = file_path.rsplit(".", 1)[0] + ".wav"

        # run ffmpeg safely
        result_ffmpeg = subprocess.run(
            ["ffmpeg", "-i", file_path, wav_path],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )

        print("FFmpeg return code:", result_ffmpeg.returncode)
        print("FFmpeg error:", result_ffmpeg.stderr.decode())

        # check if wav file created
        if not os.path.exists(wav_path):
            return {"error": "WAV file not created. FFmpeg failed."}

        print("Converted:", wav_path)

        # transcribe
        result = model.transcribe(wav_path)

        return {"text": result["text"]}

    except Exception as e:
        print("ERROR:", str(e))
        return {"error": str(e)}