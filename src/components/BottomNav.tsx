import { LayoutGrid, Users, Clock, Bell } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { motion } from "framer-motion";

const navItems = [
  { path: "/dashboard", label: "Overview", icon: LayoutGrid },
  { path: "/clients", label: "Clients", icon: Users },
  { path: "/reminders", label: "Reminders", icon: Clock },
  { path: "/notifications", label: "Notifications", icon: Bell },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-[var(--color-border)] shadow-nav">
      <div className="flex items-center justify-around h-16 pb-safe">
        {navItems.map((item) => {
          const isActive = currentPath === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="relative flex flex-col items-center justify-center gap-1 w-16 h-full active:scale-95 transition-transform"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-0.5 w-1 h-1 rounded-full bg-[var(--color-teal)]"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <Icon
                className={`w-5 h-5 transition-colors ${
                  isActive
                    ? "text-[var(--color-teal)]"
                    : "text-[var(--color-text-muted)]"
                }`}
                strokeWidth={isActive ? 2 : 1.5}
              />
              <span
                className={`text-[10px] font-medium transition-colors ${
                  isActive
                    ? "text-[var(--color-teal)]"
                    : "text-[var(--color-text-muted)]"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
