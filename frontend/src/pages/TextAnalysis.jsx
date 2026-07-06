import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

export default function TextAnalysis() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter text to analyze");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await API.post("/analysis/text", { text });
      setResult(res.data);
    } catch (err) {
      console.error("Text analysis error:", err);
      setError(err.response?.data?.detail || "Text analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const riskColor =
    result?.risk_level === "High Risk"
      ? "text-red-400"
      : result?.risk_level === "Medium Risk"
      ? "text-yellow-400"
      : "text-green-400";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar title="Text Analysis" />
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
          <textarea
            rows="6"
            className="w-full bg-slate-800 p-4 rounded-xl outline-none"
            placeholder="Enter text to analyze..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-4 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>

          {error && <p className="mt-4 text-red-400">{error}</p>}
        </div>

        {result && (
          <div className="mt-6 bg-slate-900 p-6 rounded-2xl shadow-lg space-y-3">
            <p><strong>Input:</strong> {result.input_text}</p>
            <p><strong>Sentiment:</strong> {result.sentiment}</p>
            <p><strong>Sentiment Score:</strong> {result.sentiment_score}%</p>
            <p><strong>Cyberbullying:</strong> {result.cyberbullying}</p>
            <p><strong>Toxicity Probability:</strong> {result.toxicity_probability}%</p>
            <p className={riskColor}><strong>Risk Level:</strong> {result.risk_level}</p>
            <p><strong>Threat Detected:</strong> {result.threat_detected ? "Yes" : "No"}</p>
            <p><strong>Threat Level:</strong> {result.threat_level}</p>
          </div>
        )}
      </div>
    </div>
  );
}