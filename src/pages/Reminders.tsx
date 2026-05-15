import { 
  Bell, 
  Mail, 
  Smartphone,
  Zap,
  Globe,
  MessageCircle
} from "lucide-react";
import { useEffect, useState } from "react";
import { dataService } from "@/lib/data-service";
import { useAuth } from "@/hooks/useAuth";

const toggleItems = [
  { key: "oneMonth", label: "1 Month Before Expiry", description: "Send early bird renewal notice" },
  { key: "twoWeeks", label: "2 Weeks Before Expiry", description: "Standard follow-up window" },
  { key: "twoDays", label: "2 Days Before Expiry", description: "Urgent status escalation" },
  { key: "twelveHours", label: "12 Hours Before Expiry", description: "Final automated warning" },
  { key: "atExpiry", label: "At Time of Expiry", description: "Immediate coverage lapse alert" },
] as const;

const channelItems = [
  { key: "whatsappChannel", label: "WhatsApp Shadow", description: "Internal agent briefings", icon: MessageCircle },
  { key: "emailChannel", label: "Email Gateway", description: "Professional client summaries", icon: Mail },
  { key: "smsChannel", label: "SMS Gateway", description: "Instant mobile alerts", icon: Smartphone },
  { key: "inAppChannel", label: "System Feed", description: "Dashboard intelligence", icon: Bell },
] as const;

export default function Reminders() {
  const { user } = useAuth();
  
  const [reminders, setReminders] = useState<{ id: string; title: string; type: string; status: string; target: string; time: string; }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    dataService.listReminders({ userId: user?.id }).then((data) => {
      setReminders(data);
      setIsLoading(false);
    });
  }, [user?.id]);

  return (
    <div className="w-full max-w-[1400px] mx-auto p-10 pb-32">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-[36px] font-black text-black tracking-tight leading-none">Shadow Intelligence</h1>
          <p className="text-[14px] text-gray-400 font-medium mt-2">Configure invisible alerts that help you stay devoted to your clients.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-10">
          {/* SHADOW CONFIG */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Zap className="w-5 h-5 fill-indigo-600" />
              </div>
              <div>
                <h3 className="text-[17px] font-black text-gray-900 uppercase tracking-widest">Agent Shadow Alerts</h3>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1">Silent briefings sent directly to your WhatsApp</p>
              </div>
            </div>

            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden p-2">
              {[
                { key: "shadowUrgent", label: "Critical Expiration Briefing", description: "WhatsApp me 48h before any policy lapse with a suggested script." },
                { key: "shadowCross", label: "Cross-Sell Opportunity Brief", description: "Notify me when a client is eligible for life or bundle discounts." },
                { key: "shadowRisk", label: "Churn Prevention Briefing", description: "Alert me when high-value accounts show signs of seeking competitors." },
              ].map((item, i) => (
                <div key={item.key} className={`flex items-center justify-between px-8 py-7 hover:bg-gray-50/50 transition-colors ${i < 2 ? 'border-b border-gray-50' : ''}`}>
                  <div className="max-w-[70%]">
                    <p className="text-[15px] font-black text-gray-900">{item.label}</p>
                    <p className="text-[13px] text-gray-400 font-medium mt-1">{item.description}</p>
                  </div>
                  <button className="w-14 h-8 rounded-full bg-indigo-600 p-1 flex items-center justify-end transition-all shadow-md">
                    <div className="w-6 h-6 bg-white rounded-full shadow-md" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* CUSTOMER AUTOMATION */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[17px] font-black text-gray-900 uppercase tracking-widest">Customer Direct Sequences</h3>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1">External delivery for direct client outreach</p>
              </div>
            </div>

            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden p-2 opacity-60">
              {toggleItems.map((item, i) => (
                <div key={item.key} className={`flex items-center justify-between px-8 py-7 hover:bg-gray-50/50 transition-colors ${i < toggleItems.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <div className="max-w-[70%]">
                    <p className="text-[15px] font-black text-gray-900">{item.label}</p>
                    <p className="text-[13px] text-gray-400 font-medium mt-1">{item.description}</p>
                  </div>
                  <button className="w-14 h-8 rounded-full bg-gray-100 p-1 flex items-center justify-start transition-all">
                    <div className="w-6 h-6 bg-white rounded-full shadow-md" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-8">
            {/* DELIVERY CHANNELS */}
            <section className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm">
              <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-widest mb-8">Intelligence Gateways</h3>
              <div className="space-y-4">
                {channelItems.map((channel) => (
                  <div key={channel.key} className="flex items-center gap-5 p-5 rounded-[28px] border border-gray-50 hover:bg-gray-50/50 transition-all cursor-pointer group">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                      channel.key === 'whatsappChannel' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-gray-50 text-gray-300 group-hover:bg-gray-100'
                    }`}>
                      <channel.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[14px] font-black text-gray-900">{channel.label}</p>
                      <p className="text-[12px] text-gray-400 font-medium">{channel.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* QUEUE */}
            <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[16px] font-black text-gray-900 uppercase tracking-widest">Shadow Queue</h3>
                <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md uppercase tracking-wider">Active Monitor</span>
              </div>
              <div className="space-y-4">
                {isLoading ? (
                  <div className="h-20 bg-gray-50 animate-pulse rounded-3xl" />
                ) : reminders.map((r, i) => (
                  <div key={i} className="p-6 bg-white border border-gray-50 rounded-[32px] hover:border-indigo-100 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[14px] font-black text-gray-900">{r.title}</p>
                      <MessageCircle className="w-4 h-4 text-indigo-400" />
                    </div>
                    <p className="text-[12px] text-gray-400 font-medium line-clamp-1">Preparing brief for {r.title}...</p>
                    <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Urgency: {r.target}</span>
                      <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
