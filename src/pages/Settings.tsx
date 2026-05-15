import { useEffect, useState } from "react";
import { 
  User, 
  Smartphone, 
  Shield, 
  MessageCircle, 
  Zap,
  Save,
  Check
} from "lucide-react";
import { toast } from "sonner";
import { useUser } from "@clerk/clerk-react";
import { dataService } from "@/lib/data-service";

export default function Settings() {
  const { user } = useUser();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState({
    agentName: "",
    agentPhone: "",
    shadowMode: true,
    whatsappAlerts: true,
    lowPriorityBriefs: false
  });

  useEffect(() => {
    if (user?.id) {
      dataService.getProfile(user.id).then(profile => {
        setSettings({
          agentName: profile?.full_name || user.fullName || "",
          agentPhone: profile?.whatsapp_number || "",
          shadowMode: true,
          whatsappAlerts: true,
          lowPriorityBriefs: false
        });
        setIsLoading(false);
      });
    }
  }, [user?.id, user?.fullName]);

  const handleSave = async () => {
    if (!user?.id) return;
    setIsSaving(true);
    try {
      await dataService.updateProfile({
        full_name: settings.agentName,
        whatsapp_number: settings.agentPhone.replace(/\D/g, '')
      }, user.id);

      toast.success("Agent Intelligence Profile Updated", {
        icon: <Check className="w-4 h-4 text-emerald-500" />
      });
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="p-20 text-center text-gray-400 font-bold uppercase tracking-widest">Loading Configuration...</div>;
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-10 pb-32">
      <div className="mb-12">
        <h1 className="text-[36px] font-black text-black tracking-tight leading-none">System Configuration</h1>
        <p className="text-[14px] text-gray-400 font-medium mt-2">Manage your Agent Identity and Shadow Assistant parameters.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* LEFT: MAIN SETTINGS */}
        <div className="md:col-span-8 space-y-8">
          
          {/* AGENT IDENTITY */}
          <section className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <h3 className="text-[17px] font-black text-black uppercase tracking-tight">Agent Identity</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Professional Display Name</label>
                <input 
                  type="text" 
                  value={settings.agentName}
                  onChange={(e) => setSettings({...settings, agentName: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-[14px] font-bold focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Agent WhatsApp Number (For Briefings)</label>
                <div className="relative">
                  <Smartphone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    value={settings.agentPhone}
                    onChange={(e) => setSettings({...settings, agentPhone: e.target.value})}
                    className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-2xl text-[14px] font-bold focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                <p className="text-[11px] text-gray-400 font-medium mt-3 ml-1">This is where Zoe will send your silent 'Shadow Briefings'.</p>
              </div>
            </div>
          </section>

          {/* SHADOW ASSISTANT PARAMETERS */}
          <section className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Zap className="w-5 h-5 fill-indigo-600" />
              </div>
              <h3 className="text-[17px] font-black text-black uppercase tracking-tight">Shadow Assistant</h3>
            </div>

            <div className="space-y-4">
              {[
                { key: "shadowMode", label: "Master Shadow Mode", description: "Enable background monitoring and WhatsApp briefings." },
                { key: "whatsappAlerts", label: "WhatsApp Direct Delivery", description: "Receive briefings as instant WhatsApp messages." },
                { key: "lowPriorityBriefs", label: "Include Low Priority", description: "Get notified about non-urgent cross-sell leads." },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-6 rounded-[28px] border border-gray-50 hover:bg-gray-50/50 transition-all">
                  <div className="max-w-[70%]">
                    <p className="text-[15px] font-black text-gray-900">{item.label}</p>
                    <p className="text-[13px] text-gray-400 font-medium mt-1">{item.description}</p>
                  </div>
                  <button 
                    onClick={() => setSettings({...settings, [item.key]: !settings[item.key as keyof typeof settings]})}
                    className={`w-14 h-8 rounded-full p-1 flex items-center transition-all ${settings[item.key as keyof typeof settings] ? 'bg-indigo-600 justify-end' : 'bg-gray-200 justify-start'}`}
                  >
                    <div className="w-6 h-6 bg-white rounded-full shadow-md" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT: SYSTEM STATUS */}
        <div className="md:col-span-4 space-y-8">
          <section className="bg-gray-900 rounded-[40px] p-10 text-white overflow-hidden relative group">
            <Shield className="absolute top-0 right-0 w-32 h-32 text-white/5 -mr-10 -mt-10" />
            <div className="relative z-10">
              <h4 className="text-[15px] font-black uppercase tracking-widest mb-6">Network Status</h4>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-[13px] font-bold">Supabase Realtime: OK</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-[13px] font-bold">WhatsApp Gateway: Active</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <p className="text-[13px] font-bold">Zoe Intelligence: v2.4</p>
                </div>
              </div>
              
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="w-full mt-10 h-14 bg-white text-black rounded-2xl font-black text-[14px] flex items-center justify-center gap-3 hover:bg-gray-100 transition-all active:scale-95 disabled:opacity-50"
              >
                {isSaving ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : <Save className="w-5 h-5" />}
                Save Configuration
              </button>

              <button 
                onClick={async () => {
                  if (!user?.id) return;
                  setIsSaving(true);
                  try {
                    await dataService.seedDatabase(user.id);
                    toast.success("Test Intelligence Seeded");
                  } catch {
                    toast.error("Seeding failed");
                  } finally {
                    setIsSaving(false);
                  }
                }}
                disabled={isSaving}
                className="w-full mt-4 h-14 bg-blue-600/10 text-blue-600 rounded-2xl font-black text-[13px] flex items-center justify-center gap-3 hover:bg-blue-600/20 transition-all active:scale-95 disabled:opacity-50 border border-blue-100"
              >
                <Zap className="w-4 h-4 fill-blue-600" />
                Seed Test Intelligence
              </button>
            </div>
          </section>

          <section className="bg-indigo-50 rounded-[40px] p-10 border border-indigo-100">
            <MessageCircle className="w-8 h-8 text-indigo-600 mb-6" />
            <h4 className="text-[16px] font-black text-indigo-900 mb-2">Shadow Briefing API</h4>
            <p className="text-[13px] text-indigo-700/60 font-medium leading-relaxed">
              Zoe uses a dedicated Cloud Number to push briefings to your phone. To investors, highlight this as 'Zero-Latency Portfolio Stewardship'.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
