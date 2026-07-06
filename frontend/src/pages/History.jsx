import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

export default function History() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/analysis/history")
      .then((res) => setHistory(res.data))
      .catch((err) => {
        console.error("History error:", err);
        setError(err.response?.data?.detail || "Failed to load history");
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar title="Analysis History" />
      <div className="p-6 max-w-5xl mx-auto">
        {error && <p className="text-red-400 mb-4">{error}</p>}

        {history.length === 0 && !error && (
          <p className="text-slate-400">No analysis history found.</p>
        )}

        {history.map((item) => (
          <div key={item._id} className="bg-slate-900 p-4 rounded-xl mb-4">
            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>Input:</strong> {item.input_text || item.transcribed_text}</p>
            <p><strong>Cyberbullying:</strong> {item.cyberbullying}</p>
            <p><strong>Risk Level:</strong> {item.risk_level}</p>
            <p><strong>Threat Level:</strong> {item.threat_level}</p>
            <p><strong>Created At:</strong> {item.created_at || "N/A"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}