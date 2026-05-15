import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Smartphone, 
  ArrowRight, 
  Shield, 
  Check,
  Zap
} from "lucide-react";
import { dataService } from "@/lib/data-service";
import { toast } from "sonner";

export default function OnboardingModal({ isOpen, onComplete }: { isOpen: boolean, onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleComplete = async () => {
    if (!phone) return toast.error("WhatsApp number is required for Shadow Intelligence");
    setIsSaving(true);
    try {
      await dataService.updateProfile({ whatsapp_number: phone });
      toast.success("Shadow Intelligence Activated", {
        icon: <Check className="w-4 h-4 text-emerald-500" />
      });
      onComplete();
    } catch {
      toast.error("Failed to activate intelligence profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-[48px] p-12 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
            
            <div className="relative z-10">
              {step === 1 ? (
                <div className="space-y-8 text-center">
                  <div className="w-20 h-20 bg-indigo-600 rounded-[32px] flex items-center justify-center mx-auto shadow-xl shadow-indigo-200">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h2 className="text-[32px] font-black text-gray-900 tracking-tight leading-tight">Welcome to Zoe Shadow</h2>
                    <p className="text-[15px] text-gray-400 font-medium mt-3">You've just unlocked Enterprise-grade AI stewardship.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 text-left">
                    {[
                      { icon: Zap, text: "Autonomous portfolio monitoring" },
                      { icon: Smartphone, text: "Direct WhatsApp shadow briefings" },
                      { icon: Check, text: "Context-aware outreach scripts" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 p-5 bg-gray-50 rounded-[24px]">
                        <item.icon className="w-5 h-5 text-indigo-600" />
                        <span className="text-[14px] font-bold text-gray-700">{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setStep(2)}
                    className="w-full h-16 bg-gray-900 text-white rounded-[24px] font-black text-[16px] flex items-center justify-center gap-3 hover:bg-black transition-all"
                  >
                    Activate My Intelligence <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-[20px] font-black text-gray-900 tracking-tight">Intelligence Gateway</h3>
                      <p className="text-[13px] text-gray-400 font-medium">Where should Zoe send your shadow briefings?</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">WhatsApp Number</label>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-[14px] font-bold text-gray-400">+</span>
                      <input 
                        type="text" 
                        placeholder="1234567890"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        className="w-full pl-10 pr-6 h-16 bg-gray-50 border-none rounded-[24px] text-[16px] font-bold focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                    </div>
                    <p className="text-[12px] text-indigo-600/60 font-medium px-2">
                      Zoe will push silent briefings to this number to help you appear devoted to your clients.
                    </p>
                  </div>

                  <button 
                    onClick={handleComplete}
                    disabled={isSaving}
                    className="w-full h-16 bg-indigo-600 text-white rounded-[24px] font-black text-[16px] flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all active:scale-95 shadow-xl shadow-indigo-100 disabled:opacity-50"
                  >
                    {isSaving ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : "Start Receiving Briefings"}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
