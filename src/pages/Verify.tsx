import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ShieldCheck, Check, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Verify() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(45);
  const [isVerifying, setIsVerifying] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (step === 2 && resendTimer > 0) {
      const interval = setInterval(() => {
        setResendTimer((t) => t - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step, resendTimer]);

  useEffect(() => {
    if (step === 3) {
      const timeout = setTimeout(() => {
        navigate("/dashboard");
      }, 2500);
      return () => clearTimeout(timeout);
    }
  }, [step, navigate]);

  const handleSendCode = () => {
    if (phone.length >= 7) {
      setStep(2);
      setResendTimer(45);
      toast.success("Code sent to " + phone);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    if (index === 5 && value) {
      const code = [...newOtp.slice(0, 5), value].join("");
      if (code.length === 6) {
        verifyCode();
      }
    }
  };

  const verifyCode = async () => {
    setIsVerifying(true);
    // Mock verification
    setTimeout(() => {
      setIsVerifying(false);
      setStep(3);
    }, 1500);
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const progressWidth = step === 1 ? "33%" : step === 2 ? "66%" : "100%";

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-gray-50 z-50">
        <motion.div
          className="h-full bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]"
          animate={{ width: progressWidth }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-[360px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-sky-50 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                   <Phone className="w-10 h-10 text-sky-600" />
                </div>
                
                <h2 className="text-[24px] font-bold text-gray-900 tracking-tight">
                  Premium Access
                </h2>
                <p className="text-[14px] text-gray-400 font-medium mt-2 leading-relaxed">
                  Verify your identity to unlock your secure insurance agency dashboard.
                </p>

                <div className="mt-10 space-y-4 text-left">
                  <label className="block text-[10px] font-black text-gray-300 uppercase tracking-widest ml-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full h-14 px-5 bg-gray-50 border border-gray-100 rounded-2xl text-[16px] font-bold text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-4 focus:ring-sky-500/5 focus:border-sky-500/20 transition-all shadow-sm"
                  />
                </div>

                <button
                  onClick={handleSendCode}
                  disabled={phone.length < 7}
                  className="w-full h-14 mt-8 bg-gray-900 text-white rounded-2xl font-bold text-[15px] shadow-xl shadow-gray-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  Get Secure Code
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate("/dashboard")}
                  className="mt-6 text-[12px] font-bold text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors"
                >
                  Skip for now
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                   <ShieldCheck className="w-10 h-10 text-emerald-600" />
                </div>

                <h2 className="text-[24px] font-bold text-gray-900 tracking-tight">
                  Enter Code
                </h2>
                <p className="text-[14px] text-gray-400 font-medium mt-2">
                  We&apos;ve sent a secure key to <span className="text-gray-900 font-bold">{phone}</span>
                </p>

                <div className="flex justify-center gap-2.5 mt-10">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => { otpRefs.current[i] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="w-11 h-14 bg-gray-50 border border-gray-100 rounded-2xl text-center text-[20px] font-black text-gray-900 focus:outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500/20 transition-all shadow-sm"
                    />
                  ))}
                </div>

                <div className="mt-8">
                  {resendTimer > 0 ? (
                    <div className="flex items-center justify-center gap-2 text-[12px] font-bold text-gray-300 uppercase tracking-widest">
                       <span className="w-1.5 h-1.5 rounded-full bg-gray-200 animate-pulse" />
                       Wait {resendTimer}s
                    </div>
                  ) : (
                    <button
                      onClick={() => setResendTimer(45)}
                      className="text-[12px] font-bold text-sky-600 uppercase tracking-widest hover:underline"
                    >
                      Resend Code
                    </button>
                  )}
                </div>

                <button
                  onClick={verifyCode}
                  disabled={isVerifying || otp.join("").length < 6}
                  className="w-full h-14 mt-10 bg-gray-900 text-white rounded-2xl font-bold text-[15px] shadow-xl shadow-gray-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-40"
                >
                  {isVerifying ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : "Verify Now"}
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-24 h-24 mx-auto mb-8 rounded-[32px] bg-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/20"
                >
                  <motion.div
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                  >
                     <Check className="w-12 h-12 text-white" strokeWidth={4} />
                  </motion.div>
                </motion.div>

                <h2 className="text-[28px] font-bold text-gray-900 tracking-tight">
                  Welcome to Zoe
                </h2>
                <p className="text-[15px] text-gray-400 font-medium mt-3 px-4">
                  Your identity is verified. Your premium portfolio is ready for management.
                </p>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => navigate("/dashboard")}
                  className="w-full h-14 mt-10 bg-gray-900 text-white rounded-2xl font-bold text-[15px] shadow-xl shadow-gray-900/20 active:scale-[0.98] transition-all"
                >
                  Go to Dashboard
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
