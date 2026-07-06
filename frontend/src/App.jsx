import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TextAnalysis from "./pages/TextAnalysis";
import VoiceAnalysis from "./pages/VoiceAnalysis";
import InstagramDemo from "./pages/InstagramDemo";
import InstagramSecurity from "./pages/InstagramSecurity";
import InstagramProfile from "./pages/InstagramProfile";
import Reels from "./pages/Reels";
import Notifications from "./pages/Notifications";
import History from "./pages/History";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/text-analysis" element={<ProtectedRoute><TextAnalysis /></ProtectedRoute>} />
      <Route path="/voice-analysis" element={<ProtectedRoute><VoiceAnalysis /></ProtectedRoute>} />
      <Route path="/instagram-demo" element={<ProtectedRoute><InstagramDemo /></ProtectedRoute>} />
      <Route path="/instagram-security" element={<ProtectedRoute><InstagramSecurity /></ProtectedRoute>} />
      <Route path="/instagram-profile" element={<ProtectedRoute><InstagramProfile /></ProtectedRoute>} />
      <Route path="/reels" element={<ProtectedRoute><Reels /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
    </Routes>
  );
}