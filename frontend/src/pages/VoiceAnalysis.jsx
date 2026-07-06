import { useRef, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

export default function VoiceAnalysis() {
  const [file, setFile] = useState(null);
  const [audioURL, setAudioURL] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);

  const startRecording = async () => {
    try {
      setError("");
      setResult(null);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const recordedFile = new File([blob], "recorded_audio.webm", {
          type: "audio/webm",
        });

        setFile(recordedFile);
        setAudioURL(URL.createObjectURL(blob));

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
        }
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      console.error("Microphone access error:", err);
      setError("Microphone access denied or not available.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const handleFileSelect = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setAudioURL(URL.createObjectURL(selected));
    setResult(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload or record an audio file.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await API.post("/analysis/voice", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(res.data);
    } catch (err) {
      console.error("Voice analysis error:", err);
      setError(err.response?.data?.detail || "Voice analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar title="Voice Analysis" />

      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-slate-900 rounded-2xl p-6 shadow-xl">
          <h2 className="text-2xl font-bold text-purple-400 mb-4">
            Voice Cyberbullying Detection
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800 p-4 rounded-xl">
              <h3 className="text-lg font-semibold mb-3">Upload Audio</h3>
              <input
                type="file"
                accept=".mp3,.wav,.m4a,.webm"
                onChange={handleFileSelect}
                className="block w-full text-sm text-slate-300"
              />
            </div>

            <div className="bg-slate-800 p-4 rounded-xl">
              <h3 className="text-lg font-semibold mb-3">Record from Microphone</h3>
              <div className="flex gap-3">
                <button
                  onClick={startRecording}
                  disabled={recording}
                  className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-semibold disabled:opacity-50"
                >
                  Start Recording
                </button>
                <button
                  onClick={stopRecording}
                  disabled={!recording}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold disabled:opacity-50"
                >
                  Stop Recording
                </button>
              </div>

              {recording && (
                <p className="mt-3 text-yellow-400 animate-pulse">Recording...</p>
              )}
            </div>
          </div>

          {audioURL && (
            <div className="mt-6 bg-slate-800 p-4 rounded-xl">
              <h3 className="text-lg font-semibold mb-3">Audio Preview</h3>
              <audio controls src={audioURL} className="w-full" />
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-6 bg-purple-500 hover:bg-purple-600 px-6 py-3 rounded-xl font-semibold"
          >
            {loading ? "Analyzing..." : "Analyze Voice"}
          </button>

          {error && (
            <div className="mt-4 text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
              {error}
            </div>
          )}
        </div>

        {result && (
          <div className="mt-6 bg-slate-900 p-6 rounded-2xl shadow-lg space-y-3">
            <h3 className="text-xl font-bold text-cyan-400">Analysis Result</h3>

            <p><strong>Transcribed Text:</strong> {result.transcribed_text}</p>
            <p><strong>Sentiment:</strong> {result.sentiment}</p>
            <p><strong>Sentiment Score:</strong> {result.sentiment_score}%</p>
            <p><strong>Cyberbullying:</strong> {result.cyberbullying}</p>
            <p><strong>Toxicity Probability:</strong> {result.toxicity_probability}%</p>
            <p><strong>Threat Detected:</strong> {result.threat_detected ? "Yes" : "No"}</p>
            <p><strong>Risk Level:</strong> {result.risk_level}</p>
            <p><strong>Threat Level:</strong> {result.threat_level}</p>
          </div>
        )}
      </div>
    </div>
  );
}