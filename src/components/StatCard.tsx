import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number | string;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor: string;
  delay?: number;
}

export default function StatCard({ 
  label, 
  value, 
  trend, 
  trendType = "neutral", 
  icon: Icon, 
  iconColor, 
  delay = 0 
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group"
    >
      <div className="flex justify-between items-start mb-6">
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-inner"
          style={{ backgroundColor: `${iconColor}10` }}
        >
          <Icon className="w-6 h-6" style={{ color: iconColor }} />
        </div>
        {trend && (
          <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider ${
            trendType === "positive" ? "text-emerald-600 bg-emerald-50" : 
            trendType === "negative" ? "text-rose-600 bg-rose-50" : 
            "text-gray-400 bg-gray-50"
          }`}>
            {trend}
          </span>
        )}
      </div>

      <div>
        <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">
          {label}
        </p>
        <p className="text-[26px] font-black text-[#0a0a2e] tracking-tight">
          {value}
        </p>
      </div>

      {/* Subtle indicator bar */}
      <div className="mt-6 h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "70%" }}
          transition={{ duration: 1.2, delay: delay + 0.5 }}
          className="h-full rounded-full"
          style={{ backgroundColor: iconColor }}
        />
      </div>
    </motion.div>
  );
}
