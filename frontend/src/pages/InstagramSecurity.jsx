import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function InstagramSecurity() {
  const [form, setForm] = useState({ instagram_id: "", password: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleScan = async () => {
    setError("");
    setResult(null);

    try {
      const res = await API.post("/instagram/security-scan", form);
      setResult(res.data);
    } catch (err) {
      console.error("Instagram security error:", err);
      setError(err.response?.data?.detail || "Scan failed");
    }
  };

  const chartData = result
    ? {
        labels: ["Removed Comments", "Safe Comments"],
        datasets: [
          {
            data: [result.removed_comments, result.safe_comments],
            backgroundColor: ["#ef4444", "#22c55e"]
          }
        ]
      }
    : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar title="Personalized Instagram Security" />
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-slate-900 p-6 rounded-xl">
          <input
            className="w-full p-3 mb-4 rounded bg-slate-800"
            placeholder="Instagram ID"
            value={form.instagram_id}
            onChange={(e) => setForm({ ...form, instagram_id: e.target.value })}
          />
          <input
            className="w-full p-3 mb-4 rounded bg-slate-800"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button onClick={handleScan} className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl">
            Scan
          </button>

          {error && <p className="mt-4 text-red-400">{error}</p>}
        </div>

        {result && (
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900 p-6 rounded-xl space-y-2">
              <p><strong>Scanned Comments:</strong> {result.scanned_comments}</p>
              <p><strong>Detected Bullying:</strong> {result.detected_bullying}</p>
              <p><strong>Removed Comments:</strong> {result.removed_comments}</p>
              <p><strong>Safe Comments:</strong> {result.safe_comments}</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl">
              {chartData && <Pie data={chartData} />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}