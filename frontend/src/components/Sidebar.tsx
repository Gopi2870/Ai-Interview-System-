import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  LayoutDashboard, 
  UploadCloud, 
  UserCircle, 
  PlayCircle, 
  History, 
  BarChart3, 
  Settings, 
  Shield 
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const links = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Upload Resume", path: "/upload-resume", icon: UploadCloud },
    { name: "Candidate Profile", path: "/profile", icon: UserCircle },
    { name: "Mock Interview", path: "/interview", icon: PlayCircle },
    { name: "Interview History", path: "/history", icon: History },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-80px)] sticky top-20 glass border-r border-white/20 dark:border-slate-800/40 bg-white/10 dark:bg-slate-950/10 backdrop-blur-md hidden md:flex flex-col justify-between py-6 px-4">
      <div className="space-y-6">
        <div className="px-3">
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Navigation Menu
          </p>
        </div>
        <nav className="space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive 
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span>{link.name}</span>
              </Link>
            );
          })}

          {user.is_admin && (
            <Link
              to="/admin"
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                location.pathname === "/admin" 
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Shield size={18} />
              <span>Admin Panel</span>
            </Link>
          )}
        </nav>
      </div>

      <div className="px-3 border-t border-slate-200/50 dark:border-slate-800/50 pt-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold shadow-md">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[140px]">
              {user.username}
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate max-w-[140px]">
              {user.email}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
