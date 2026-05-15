import { useLocation, useNavigate, Outlet } from "react-router";
import { LayoutGrid, Users, Clock, Bell, LogOut, Shield, Settings as SettingsIcon, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser, useClerk } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { dataService } from "@/lib/data-service";

const navItems = [
  { path: "/dashboard", label: "Intelligence", icon: LayoutGrid },
  { path: "/clients", label: "Directory", icon: Users },
  { path: "/reminders", label: "Shadow", icon: Clock },
  { path: "/notifications", label: "Feed", icon: Bell },
  { path: "/settings", label: "Settings", icon: SettingsIcon },
];

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const { signOut } = useClerk();
  const [unreadCount] = useState(3); 
  const currentPath = location.pathname;

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [profile, setProfile] = useState<{ whatsapp_number?: string } | null>(null);

  useEffect(() => {
    if (user?.id) {
      dataService.getProfile(user.id).then(setProfile);
    }
  }, [user?.id, showProfileMenu]);

  const currentItem = navItems.find((i) => i.path === currentPath);
  const isMainTab = !!currentItem;

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans selection:bg-blue-100">
      {/* 
        ========================================================================
        ISOLATED ISLAND NAVIGATION (APPLE STYLE)
        ======================================================================== 
      */}
      <div className="fixed top-6 left-0 right-0 z-50 px-6 flex justify-center pointer-events-none">
        <nav className="w-full max-w-5xl h-14 bg-white/70 backdrop-blur-2xl border border-white/50 rounded-full flex items-center justify-between px-4 shadow-[0_8px_32px_rgba(0,0,0,0.04)] pointer-events-auto">
          
          {/* BRAND IDENTITY */}
          <div className="flex items-center gap-3 cursor-pointer group px-2" onClick={() => navigate("/dashboard")}>
            <div className="w-8 h-8 bg-[#0a0a2e] rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/10 transition-all group-hover:scale-105 active:scale-95">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-[15px] font-black text-gray-900 tracking-tight hidden sm:block">Zoe Agent Intelligence</span>
          </div>

          {/* MAIN NAV LINKS */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPath.startsWith(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-bold transition-all active:scale-95 ${
                    isActive 
                      ? "text-[#0a0a2e] bg-gray-100/50" 
                      : "text-gray-400 hover:text-gray-900 hover:bg-gray-50/50"
                  }`}
                >
                  {item.label}
                  {item.path === "/notifications" && unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full border-2 border-white" />
                  )}
                </button>
              );
            })}
          </div>

          {/* SYSTEM USER IDENTITY */}
          <div className="flex items-center gap-2 relative">
            <button 
              className="flex items-center gap-2 pl-3 pr-1.5 py-1 rounded-full bg-gray-50/50 border border-gray-100 hover:border-gray-200 transition-all group"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <span className="text-[12px] font-bold text-gray-700 hidden lg:block">
                {user?.firstName || "Agent"}
              </span>
              
              {user?.imageUrl ? (
                <img 
                  src={user.imageUrl} 
                  alt="Profile" 
                  className="w-7 h-7 rounded-full border border-white shadow-sm object-cover"
                />
              ) : (
                <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-[11px]">
                  {user?.firstName?.charAt(0) || "A"}
                </div>
              )}
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-12 right-0 w-64 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-gray-100 py-2 z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-gray-50 mb-1">
                    <p className="text-[13px] font-bold text-gray-900 leading-none">{user?.fullName || "Agent Intelligence"}</p>
                    <p className="text-[11px] text-gray-400 mt-1.5 truncate">{user?.primaryEmailAddress?.emailAddress}</p>
                    
                    {profile?.whatsapp_number && (
                      <div className="mt-3 flex items-center gap-1.5 px-2 py-1 bg-indigo-50 rounded-lg w-fit">
                        <Smartphone className="w-3 h-3 text-indigo-600" />
                        <span className="text-[10px] font-black text-indigo-600 tracking-tighter">+{profile.whatsapp_number}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="px-1.5 pt-1 space-y-0.5">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate("/settings");
                      }}
                      className="w-full px-3 py-2.5 text-left text-[13px] font-bold text-gray-700 hover:bg-gray-50 rounded-xl flex items-center gap-2.5 transition-colors group"
                    >
                      <SettingsIcon className="w-4 h-4 text-gray-400 group-hover:text-gray-900" />
                      Update Profile
                    </button>

                    <button
                      onClick={handleSignOut}
                      className="w-full px-3 py-2.5 text-left text-[13px] font-bold text-rose-500 hover:bg-rose-50 rounded-xl flex items-center gap-2.5 transition-colors group"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out of System
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </div>

      {/* MOBILE HEADER (REFINED) */}
      {isMainTab && (
        <header className="md:hidden sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100">
          <div className="flex items-center justify-between h-14 px-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#0a0a2e] rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/10">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-[14px] font-black text-gray-900 tracking-tight">Zoe</span>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => navigate("/notifications")} className="relative p-1.5">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full border-2 border-white" />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto md:pt-32 pt-6 pb-28 md:pb-12 px-4 md:px-12">
        <Outlet />
      </main>

      {/* MOBILE BOTTOM NAV (ISLAND STYLE) */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-50 flex justify-center">
        <nav className="w-full h-16 bg-white/90 backdrop-blur-xl border border-white/50 rounded-full shadow-2xl flex items-center justify-around px-2">
          {navItems.map((item) => {
            const isActive = currentPath.startsWith(item.path);
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="relative flex flex-col items-center justify-center w-12 h-12 transition-all active:scale-90"
              >
                <div className={`p-2 rounded-xl transition-all ${isActive ? "bg-gray-100 text-[#0a0a2e]" : "text-gray-400"}`}>
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                </div>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator-mobile"
                    className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#0a0a2e]"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Dismiss profile menu area */}
      {showProfileMenu && (
        <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
      )}
    </div>
  );
}
