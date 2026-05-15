import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  Check, 
  MessageCircle, 
  ChevronRight,
  ShieldAlert,
  TrendingUp,
  UserPlus,
  ArrowRight
} from "lucide-react";
import { dataService } from "@/lib/data-service";
import { whatsappService } from "@/lib/whatsapp-service";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const filterTabs = [
  { id: "all", label: "All Briefings" },
  { id: "urgent", label: "Critical" },
  { id: "opportunity", label: "Growth" },
  { id: "system", label: "System Logs" },
] as const;

export default function NotificationsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [notifications, setNotifications] = useState<{ id?: string; title?: string; message?: string; type: string; clientName?: string; createdAt: string; read?: boolean; }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [agentPhone, setAgentPhone] = useState("");

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      dataService.listNotifications({ userId: user?.id }),
      dataService.getProfile(user?.id)
    ]).then(([data, profile]) => {
      if (profile?.whatsapp_number) {
        setAgentPhone(profile.whatsapp_number);
      }
      
      const enriched = data.map((n: Record<string, unknown>, i: number) => ({
        ...n,
        createdAt: new Date(Date.now() - 3600000 * (i + 1)).toISOString(),
        read: i > 1,
        type: i === 0 ? 'urgent' : i === 1 ? 'opportunity' : 'system',
        clientName: i === 0 ? "Alice Thompson" : i === 1 ? "Robert Wilson" : "System"
      }));
      setNotifications(enriched);
      setIsLoading(false);
    });
  }, [user?.id]);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type: string) => {
    if (type === 'opportunity') return { icon: UserPlus, bg: "bg-indigo-50", color: "text-indigo-600" };
    if (type === 'urgent') return { icon: ShieldAlert, bg: "bg-rose-50", color: "text-rose-600" };
    if (type === 'growth') return { icon: TrendingUp, bg: "bg-emerald-50", color: "text-emerald-600" };
    return { icon: Zap, bg: "bg-gray-100", color: "text-gray-900" };
  };

  const getRelativeTime = (date: string) => {
    // eslint-disable-next-line react-hooks/purity
    const diff = Date.now() - new Date(date).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto p-10 pb-32">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-[36px] font-black text-black tracking-tight leading-none">Shadow Briefing Feed</h1>
          <p className="text-[14px] text-gray-400 font-medium mt-2">
            Zoe's background monitoring logs. Real-time intelligence delivered to you.
          </p>
        </div>
        
        <button
          onClick={markAllAsRead}
          className="h-14 px-8 bg-gray-900 text-white rounded-[24px] text-[14px] font-black flex items-center gap-3 shadow-xl shadow-gray-900/20 active:scale-95 transition-all"
        >
          <Check className="w-5 h-5" />
          Acknowledge All
        </button>
      </div>

      <div className="flex items-center gap-3 mb-10 overflow-x-auto no-scrollbar">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-3 rounded-[20px] text-[13px] font-black transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-indigo-600 text-white shadow-xl shadow-indigo-200"
                : "text-gray-400 hover:text-black hover:bg-white border border-transparent hover:border-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="popLayout">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-32 bg-gray-50 animate-pulse rounded-[40px]" />
              ))
            ) : notifications.length > 0 ? (
              notifications.map((n, i) => {
                const { icon: Icon, bg, color } = getNotificationIcon(n.type);
                return (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={`relative p-10 rounded-[48px] border transition-all flex items-start gap-8 group ${
                      n.read
                        ? "bg-white/40 border-gray-50 opacity-60"
                        : "bg-white border-gray-100 shadow-sm hover:border-indigo-200"
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-[24px] ${bg} ${color} flex items-center justify-center flex-shrink-0 shadow-sm transition-transform group-hover:scale-110`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <p className="text-[18px] font-black text-gray-900 leading-tight tracking-tight">
                            {n.title}
                          </p>
                          {!n.read && <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />}
                        </div>
                        <span className="text-[11px] font-black text-gray-300 uppercase tracking-widest">
                          {getRelativeTime(n.createdAt)}
                        </span>
                      </div>
                      <p className="text-[15px] text-gray-500 font-medium leading-relaxed max-w-2xl mb-8">
                        {n.message}
                      </p>
                      
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={async () => {
                            try {
                              toast.info("Triggering Twilio Agent Briefing...");
                              await whatsappService.sendAgentBriefing(agentPhone || "+1234567890", n.clientName || "Client", n.type, n.message || "No message");
                              toast.success("Briefing sent via Twilio!");
                            } catch (e) {
                              toast.error("Failed to send briefing");
                            }
                          }}
                          className="px-6 py-3 bg-indigo-50 text-indigo-600 rounded-[20px] text-[12px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-100 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Push Briefing to WhatsApp
                        </button>
                        <button className="px-6 py-3 bg-gray-50 text-gray-400 rounded-[20px] text-[12px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                          View Analysis
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-[48px] border border-gray-50">
                <div className="w-24 h-24 bg-gray-50 rounded-[3rem] flex items-center justify-center mb-8">
                  <Zap className="w-10 h-10 text-gray-200" />
                </div>
                <h2 className="text-[22px] font-black text-gray-900 tracking-tight">Shadow Queue Clear</h2>
                <p className="text-[14px] text-gray-400 mt-2 max-w-xs">Zoe is silently monitoring your portfolio for new events.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: INSIGHTS CARD */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-8">
            <div className="bg-indigo-600 rounded-[48px] p-12 text-white relative overflow-hidden group shadow-2xl shadow-indigo-200">
              <Zap className="absolute top-0 right-0 w-40 h-40 text-white/10 -mr-12 -mt-12 group-hover:rotate-12 transition-transform duration-700" />
              <h4 className="text-[14px] font-black uppercase tracking-widest mb-8 opacity-60">Shadow Metrics</h4>
              <div className="space-y-10">
                <div>
                  <p className="text-[32px] font-black tracking-tight leading-none">12.4k</p>
                  <p className="text-[13px] font-bold text-indigo-100/60 mt-2 uppercase tracking-widest">Events Scanned Today</p>
                </div>
                <div>
                  <p className="text-[32px] font-black tracking-tight leading-none">98.2%</p>
                  <p className="text-[13px] font-bold text-indigo-100/60 mt-2 uppercase tracking-widest">Stewardship Accuracy</p>
                </div>
                <div>
                  <p className="text-[32px] font-black tracking-tight leading-none">24</p>
                  <p className="text-[13px] font-bold text-indigo-100/60 mt-2 uppercase tracking-widest">Briefings Delivered</p>
                </div>
              </div>
              <button className="w-full mt-12 py-4 bg-white text-indigo-600 rounded-[24px] text-[13px] font-black uppercase tracking-widest shadow-xl flex items-center justify-center gap-2 group-hover:gap-4 transition-all">
                Export Log <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white rounded-[48px] border border-gray-100 p-12 shadow-sm">
              <h4 className="text-[14px] font-black text-gray-900 uppercase tracking-widest mb-6">Proactive Tip</h4>
              <p className="text-[15px] text-gray-500 font-medium leading-relaxed">
                "Agents who act on Shadow Briefings within <span className="text-black font-black">2 hours</span> see a <span className="text-emerald-500 font-black">40% higher</span> retention rate compared to manual outreach."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
