import { Bell, Menu, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

interface AppHeaderProps {
  title: string;
  showBack?: boolean;
  onMenuClick?: () => void;
  rightAction?: React.ReactNode;
}

export default function AppHeader({ title, showBack, onMenuClick, rightAction }: AppHeaderProps) {
  const navigate = useNavigate();
  const [unreadCount] = useState(3); // Mock unread count

  return (
    <header className="sticky top-0 z-50 bg-gray-50/80 backdrop-blur-xl border-b border-gray-100">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-3 w-20">
          {showBack ? (
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all active:scale-90"
            >
              <ArrowLeft className="w-5 h-5 text-gray-900" />
            </button>
          ) : (
            <button
              onClick={onMenuClick}
              className="p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all active:scale-90"
            >
              <Menu className="w-5 h-5 text-gray-900" />
            </button>
          )}
        </div>

        <h1 className="absolute left-1/2 -translate-x-1/2 text-[15px] font-black text-gray-900 uppercase tracking-widest text-center min-w-[140px] truncate">
          {title}
        </h1>

        <div className="flex items-center justify-end w-20 gap-2">
          {rightAction}
          <button
            onClick={() => navigate("/notifications")}
            className="relative p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all active:scale-90 group"
          >
            <Bell className="w-5 h-5 text-gray-400 group-hover:text-sky-500 transition-colors" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-sky-500 rounded-full ring-2 ring-gray-50" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
