import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Smartphone, 
  ArrowRight, 
  Shield, 
  Check,
  Zap,
  Globe
} from "lucide-react";
import { useNavigate } from "react-router";
import { useUser } from "@clerk/clerk-react";
import { dataService } from "@/lib/data-service";
import { toast } from "sonner";

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();

  const handleComplete = async () => {
    if (!phone) return toast.error("WhatsApp number is required for Shadow Intelligence");
    if (!user) return toast.error("User session not found");

    setIsSaving(true);
    try {
      await dataService.updateProfile({ whatsapp_number: phone }, user.id);
      toast.success("Intelligence Profile Activated");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Failed to activate profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* BACKGROUND ACCENTS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-3xl -mr-64 -mt-64 opacity-50" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl -ml-64 -mb-64 opacity-50" />

      <div className="w-full max-w-2xl relative z-10">
        {step === 1 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 text-center"
          >
            <div className="w-24 h-24 bg-indigo-600 rounded-[32px] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-200">
              <Shield className="w-12 h-12 text-white" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-[48px] font-black text-gray-900 tracking-tight leading-none">Welcome to the Future of Stewardship.</h1>
              <p className="text-[18px] text-gray-400 font-medium max-w-lg mx-auto leading-relaxed">
                You've just unlocked Zoe—your silent, cloud-powered shadow assistant.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {[
                { icon: Zap, label: "Autonomous Monitoring", desc: "Zoe scans 24/7" },
                { icon: Smartphone, label: "WhatsApp Briefings", desc: "Silent phone alerts" },
                { icon: Check, label: "Ready-to-use Scripts", desc: "Devoted client outreach" },
                { icon: Globe, label: "Cloud Powered", desc: "Works while you chill" },
              ].map((item, i) => (
                <div key={i} className="p-6 bg-gray-50 rounded-[32px] border border-transparent hover:border-indigo-100 transition-all">
                  <item.icon className="w-6 h-6 text-indigo-600 mb-3" />
                  <p className="text-[15px] font-black text-gray-900">{item.label}</p>
                  <p className="text-[13px] text-gray-400 font-medium mt-1">{item.desc}</p>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setStep(2)}
              className="w-full h-20 bg-gray-900 text-white rounded-[28px] font-black text-[18px] flex items-center justify-center gap-4 hover:bg-black transition-all shadow-xl shadow-gray-200 active:scale-95"
            >
              Continue to Setup <ArrowRight className="w-6 h-6" />
            </button>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-12"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-indigo-50 rounded-[24px] flex items-center justify-center text-indigo-600 shadow-sm">
                <Smartphone className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-[32px] font-black text-gray-900 tracking-tight">Set Your Gateway</h2>
                <p className="text-[15px] text-gray-400 font-medium">Where should Zoe send your shadow briefings?</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4 ml-2">Your WhatsApp Number (For Briefings)</label>
                <div className="relative group">
                  <div className="absolute left-8 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <span className="text-[18px] font-black text-gray-400">+</span>
                  </div>
                  <input 
                    type="text" 
                    placeholder="1234567890"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-14 pr-10 h-20 bg-gray-50 border-2 border-transparent rounded-[32px] text-[20px] font-black focus:bg-white focus:border-indigo-600/20 focus:ring-0 transition-all"
                  />
                </div>
                <div className="mt-6 p-6 bg-indigo-50 rounded-[28px] border border-indigo-100/50">
                  <p className="text-[13px] text-indigo-700/60 font-medium leading-relaxed">
                    Zoe will use this number to push **Silent Shadow Briefings**. You will receive perfectly-timed scripts and insights directly to your phone, ensuring you always look devoted to your clients.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={handleComplete}
                disabled={isSaving}
                className="w-full h-20 bg-indigo-600 text-white rounded-[32px] font-black text-[18px] flex items-center justify-center gap-4 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 active:scale-95 disabled:opacity-50"
              >
                {isSaving ? <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin" /> : "Activate Shadow Intelligence"}
              </button>
              <button 
                onClick={() => setStep(1)}
                className="text-[13px] font-black text-gray-300 uppercase tracking-widest hover:text-gray-900 transition-colors py-2"
              >
                Go Back
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
