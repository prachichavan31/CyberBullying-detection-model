import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export default function AdminPanel() {
  const [report, setReport] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    API.get("/admin/reports").then((res) => setReport(res.data));
    API.get("/dashboard/stats").then((res) => setStats(res.data));
  }, []);

  const barData = stats && {
    labels: ["High Risk", "Medium Risk", "Low Risk"],
    datasets: [
      {
        label: "Cases",
        data: [stats.high_risk, stats.medium_risk, stats.low_risk],
        backgroundColor: ["#ef4444", "#f59e0b", "#22c55e"],
      },
    ],
  };

  const doughnutData = report && {
    labels: ["Users", "Analyses", "High Risk Cases"],
    datasets: [
      {
        data: [report.total_users, report.total_analyses, report.high_risk_cases],
        backgroundColor: ["#06b6d4", "#8b5cf6", "#ef4444"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white">
      <Navbar title="Admin Dashboard" />
      <div className="max-w-6xl mx-auto p-6">
        {report && (
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl">
              <h3 className="text-lg font-bold">Total Users</h3>
              <p className="text-3xl text-cyan-400">{report.total_users}</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl">
              <h3 className="text-lg font-bold">Total Analyses</h3>
              <p className="text-3xl text-violet-400">{report.total_analyses}</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl">
              <h3 className="text-lg font-bold">High Risk Cases</h3>
              <p className="text-3xl text-red-400">{report.high_risk_cases}</p>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Bullying Trends</h3>
            {barData && <Bar data={barData} />}
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Platform Overview</h3>
            {doughnutData && <Doughnut data={doughnutData} />}
          </div>
        </div>
      </div>
    </div>
  );
}