import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Plus, 
  Mail, 
  Download,
  MailPlus,
  Zap
} from "lucide-react";

import { dataService } from "@/lib/data-service";
import { useAuth } from "@/hooks/useAuth";
import { whatsappService } from "@/lib/whatsapp-service";
import { toast } from "sonner";

const filterTabs = [
  { id: "all", label: "All Clients" },
  { id: "active", label: "Active" },
  { id: "pending", label: "Pending" },
  { id: "renewed", label: "Renewed" },
];

export default function Clients() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [clients, setClients] = useState<{ id: string; name: string; email: string; nextAction: string; premium: string; status: string; }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [agentPhone, setAgentPhone] = useState("");

  const { user } = useAuth();

  useEffect(() => {
    queueMicrotask(() => setIsLoading(true));
    Promise.all([
      dataService.listClients({ search, status: activeTab, userId: user?.id }),
      dataService.getProfile(user?.id)
    ]).then(([data, profile]) => {
      setClients(data);
      if (profile?.whatsapp_number) {
        setAgentPhone(profile.whatsapp_number);
      }
      setIsLoading(false);
    });
  }, [search, activeTab, user?.id]);

  return (
    <div className="w-full max-w-[1400px] mx-auto pb-20 px-2">
      {/* 
        ========================================================================
        CLIENTS HEADER
        ======================================================================== 
      */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-[28px] font-black text-gray-900 tracking-tight">Client Directory</h1>
          <p className="text-[14px] text-gray-400 font-medium mt-1">
            Manage your entire portfolio of <span className="text-gray-900 font-bold">{clients.length} clients</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="h-12 px-5 bg-white border border-gray-100 rounded-2xl text-[14px] font-bold text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2 shadow-sm">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button 
            onClick={() => navigate("/clients/new")}
            className="h-12 px-6 bg-blue-600 text-white rounded-2xl text-[14px] font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
          >
            <Plus className="w-4 h-4" />
            Add New Client
          </button>
        </div>
      </div>

      {/* 
        ========================================================================
        FILTERS & SEARCH
        ======================================================================== 
      */}
      <div className="bg-white rounded-[28px] border border-gray-100 p-2 mb-8 shadow-sm flex flex-col md:flex-row items-center gap-2">
        <div className="flex-1 relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by name, email, or policy type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-transparent border-none focus:ring-0 text-[14px] font-medium"
          />
        </div>
        
        <div className="h-8 w-[1px] bg-gray-100 hidden md:block" />

        <div className="flex items-center gap-1 p-1 overflow-x-auto no-scrollbar w-full md:w-auto">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-xl text-[13px] font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-gray-900 text-white shadow-md"
                  : "text-gray-400 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 
        ========================================================================
        CLIENTS TABLE
        ======================================================================== 
      */}
      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30 border-b border-gray-50">
                <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Agent Assignment</th>
                <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Contact Node</th>
                <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Portfolio Intelligence</th>
                <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Premium</th>
                <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Risk Profile</th>
                <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Ops</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50/50">
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={`skeleton-${i}`}>
                      <td colSpan={6} className="px-10 py-10">
                        <div className="h-10 bg-gray-50 animate-pulse rounded-2xl w-full" />
                      </td>
                    </tr>
                  ))
                ) : clients.length > 0 ? (
                  clients.map((client: { id: string; name: string; email: string; nextAction: string; premium: string; status: string; }, i: number) => (
                    <motion.tr
                      key={client.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="hover:bg-gray-50/50 transition-colors group cursor-pointer"
                      onClick={() => navigate(`/clients/${client.id}`)}
                    >
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-5">
                          <div className={`w-12 h-12 rounded-2xl ${client.status === 'At Risk' ? 'bg-rose-50 text-rose-600' : 'bg-[#0a0a2e]/5 text-[#0a0a2e]'} flex items-center justify-center text-[13px] font-black shadow-sm`}>
                            {client.name.split(' ').map((n: string) => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-[15px] font-black text-[#0a0a2e] group-hover:text-blue-600 transition-colors tracking-tight">{client.name}</p>
                            <p className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-widest">ID: #SYS-{1000 + client.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2.5 text-[13px] text-gray-500 font-medium">
                            <Mail className="w-3.5 h-3.5 opacity-40" />
                            {client.email}
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-indigo-600 font-black text-[11px] uppercase tracking-widest">
                            <Zap className="w-3 h-3 fill-indigo-600" /> Next Action
                          </div>
                          <span className="text-[14px] font-bold text-gray-700 tracking-tight">{client.nextAction || "Review Needed"}</span>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <span className="text-[15px] font-black text-[#0a0a2e] tracking-tight">{client.premium || "$0"}</span>
                      </td>
                      <td className="px-10 py-8">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] shadow-sm border ${
                          client.status === 'Secure' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          client.status === 'At Risk' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                          'bg-gray-100 text-gray-500 border-gray-200'
                        }`}>
                          {client.status}
                        </span>
                      </td>
                      <td className="px-10 py-8 text-right">
                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                          <button 
                            onClick={async (e) => {
                              e.stopPropagation();
                              try {
                                toast.info("Triggering Twilio Agent Briefing...");
                                await whatsappService.sendAgentBriefing(agentPhone || "+1234567890", client.name, "Normal", client.nextAction || "Review Needed", client.id);
                                toast.success("Briefing sent via Twilio!");
                              } catch (err: any) {
                                console.error("Twilio send failed", err);
                                toast.error(`Failed to send briefing: ${err?.message || "Unknown error"}`);
                              }
                            }}
                            className="p-3 rounded-xl hover:bg-white hover:shadow-lg border border-transparent hover:border-gray-100 transition-all"
                            title="Push Shadow Alert to Agent"
                          >
                            <MailPlus className="w-4 h-4 text-gray-400 hover:text-[#0a0a2e]" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-8 py-32 text-center">
                      <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center mb-6">
                          <Search className="w-8 h-8 text-gray-200" />
                        </div>
                        <p className="text-[17px] font-bold text-gray-900">No clients found</p>
                        <p className="text-[13px] text-gray-400 font-medium mt-1">Try adjusting your filters or search terms.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
