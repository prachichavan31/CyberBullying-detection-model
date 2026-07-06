import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Search,
  Clapperboard,
  Bell,
  User,
  Shield,
  LogOut,
} from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

export default function SocialLayout({ children }) {
  const location = useLocation();
  const { logout } = useContext(AuthContext);
  const { toggleTheme, theme } = useContext(ThemeContext);

  const links = [
    { to: "/instagram-demo", label: "Home", icon: <Home className="w-5 h-5" /> },
    { to: "/reels", label: "Reels", icon: <Clapperboard className="w-5 h-5" /> },
    { to: "/notifications", label: "Notifications", icon: <Bell className="w-5 h-5" /> },
    { to: "/instagram-profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    { to: "/instagram-security", label: "Security", icon: <Shield className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen flex bg-white text-slate-900 dark:bg-black dark:text-white">
      <aside className="hidden lg:flex w-[240px] min-h-screen border-r border-slate-200 dark:border-slate-800 flex-col px-4 py-6 sticky top-0">
        <h1 className="text-2xl font-bold mb-10 px-3">Instagram</h1>

        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl mb-2 hover:bg-slate-100 dark:hover:bg-slate-900 ${
              location.pathname === link.to ? "bg-slate-100 dark:bg-slate-900" : ""
            }`}
          >
            {link.icon}
            <span>{link.label}</span>
          </Link>
        ))}

        <button
          onClick={toggleTheme}
          className="mt-4 flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900"
        >
          <Search className="w-5 h-5" />
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>

        <button
          onClick={logout}
          className="mt-auto flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-slate-900 text-red-500"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </aside>

      <main className="flex-1">{children}</main>
    </div>
  );
}