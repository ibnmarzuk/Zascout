import React, { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  Home, Folder, Target, Gift, Briefcase, Award, 
  Calendar, Bookmark, User as UserIcon, Settings, 
  LogOut, Menu, X, Compass, Zap
} from "lucide-react";
import { cn } from "../lib/utils";

const NAV_ITEMS = [
  { to: "/dashboard", icon: <Home size={20} />, label: "Dashboard" },
  { to: "/opportunities", icon: <Folder size={20} />, label: "All Opportunities" },
  { to: "/opportunities/quests", icon: <Target size={20} />, label: "Quests" },
  { to: "/opportunities/bounties", icon: <Gift size={20} />, label: "Bounties" },
  { to: "/opportunities/gigs", icon: <Briefcase size={20} />, label: "Gigs" },
  { to: "/opportunities/grants", icon: <Award size={20} />, label: "Grants" },
  { to: "/events", icon: <Calendar size={20} />, label: "Events" },
  { to: "/saved", icon: <Bookmark size={20} />, label: "Saved Opportunities" },
  { to: "/profile", icon: <UserIcon size={20} />, label: "Profile" },
  { to: "/settings", icon: <Settings size={20} />, label: "Settings" },
  { to: "/scout", icon: <Zap size={20} />, label: "AI Scout" },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const SidebarContent = () => (
    <>
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-white/5">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
            <Compass className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">ZAScout<span className="text-slate-400">DAO</span></span>
        </Link>
      </div>
      
      <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-4 space-y-1 scrollbar-hide">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-cyan-500/10 text-cyan-400" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <div className={cn("transition-colors", isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300")}>
                {item.icon}
              </div>
              {item.label}
              {item.to === "/scout" && (
                <span className="ml-auto text-[10px] uppercase tracking-wider font-bold bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/20">
                  Coming Soon
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/5 p-4">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition-all hover:bg-red-500/10 hover:text-red-400 group"
        >
          <LogOut size={20} className="text-slate-500 group-hover:text-red-400 transition-colors" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500/30 overflow-hidden">
      {/* Mobile Sidebar overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 transform bg-slate-900 border-r border-slate-800 transition-transform duration-300 ease-in-out lg:hidden flex flex-col",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <SidebarContent />
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-800 lg:bg-slate-900 z-10 shrink-0">
        <SidebarContent />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        {/* Top Bar (Mobile & Desktop) */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900/50 backdrop-blur px-4 lg:px-8 z-30">
          <div className="flex items-center gap-4 lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <Compass className="h-6 w-6 text-cyan-400" />
              <span className="font-bold text-white tracking-tight">ZAScout<span className="text-slate-400">DAO</span></span>
            </Link>
          </div>
          
          <div className="hidden lg:flex flex-1">
            {/* Desktop top bar left (can add search here in future) */}
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="p-2 -mr-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex flex-col items-end mr-2">
                <span className="text-xs text-slate-400 font-medium tracking-wider">Welcome</span>
                <span className="text-sm font-medium text-cyan-400">{user?.name || user?.username}</span>
              </div>
              <Link to="/profile" className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 transition-colors">
                <UserIcon size={16} />
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-950 scrollbar-hide">
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
