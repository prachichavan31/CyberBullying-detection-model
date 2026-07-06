import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import { Type, Mic, Instagram, Shield } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar title="Dashboard" />
      <div className="p-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Text Analysis" icon={<Type />} onClick={() => navigate("/text-analysis")} />
        <Card title="Voice Analysis" icon={<Mic />} onClick={() => navigate("/voice-analysis")} color="from-purple-500 to-pink-600" />
        <Card title="Instagram Demo" icon={<Instagram />} onClick={() => navigate("/instagram-demo")} color="from-orange-500 to-red-600" />
        <Card title="Personalized Instagram Security" icon={<Shield />} onClick={() => navigate("/instagram-security")} color="from-green-500 to-emerald-600" />
      </div>
    </div>
  );
}
