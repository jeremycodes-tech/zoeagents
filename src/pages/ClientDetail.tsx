import { useParams, useNavigate } from "react-router";
// import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone,
  MessageSquare,
  RefreshCw, 
  Shield, 
  Clock, 
  Pencil, 
  Trash2, 
  ChevronLeft,
  Mail,
  CreditCard,
  FileText,
  AlertCircle,
  MoreVertical
} from "lucide-react";
import { useEffect, useState } from "react";
import { dataService } from "@/lib/data-service";
import { toast } from "sonner";

export default function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [client, setClient] = useState<{ name: string; status: string; premium?: string; policy?: string; email?: string; phone?: string; } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRenewing, setIsRenewing] = useState(false);

  useEffect(() => {
    if (!id) return;
    setIsLoading(true);
    dataService.getClient(id).then((data) => {
      setClient(data);
      setIsLoading(false);
    });
  }, [id]);

  const handleRenew = async () => {
    if (!id) return;
    setIsRenewing(true);
    try {
      await dataService.renewClient(id);
      toast.success("Policy renewal process initiated");
      const updated = await dataService.getClient(id);
      setClient(updated);
    } catch {
      toast.error("Failed to renew policy");
    } finally {
      setIsRenewing(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !confirm("Are you sure you want to permanently delete this client profile?")) return;
    try {
      await dataService.deleteClient(id);
      toast.success("Client profile removed");
      navigate("/clients");
    } catch {
      toast.error("Failed to delete client");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-[13px] font-bold text-gray-400 mt-4 uppercase tracking-widest">Accessing Records...</p>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-rose-50 rounded-[2.5rem] flex items-center justify-center mb-6 text-rose-500">
          <AlertCircle className="w-10 h-10" />
        </div>
        <h2 className="text-[20px] font-black text-gray-900 tracking-tight">Record Not Found</h2>
        <p className="text-[14px] text-gray-400 mt-2 max-w-xs">The client record you are looking for does not exist or has been moved.</p>
        <button onClick={() => navigate("/clients")} className="mt-8 px-6 py-3 bg-gray-900 text-white rounded-2xl font-bold text-[13px]">
          Return to Directory
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto pb-32 px-2">
      {/* 
        ========================================================================
        CLIENT HEADER & QUICK ACTIONS
        ======================================================================== 
      */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate("/clients")}
            className="w-10 h-10 rounded-full border border-gray-100 bg-white flex items-center justify-center text-gray-500 hover:text-gray-900 transition-all shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
              client.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}>
              {client.status}
            </span>
            <h1 className="text-[28px] font-black text-gray-900 tracking-tight mt-1">{client.name}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate(`/clients/${id}/edit`)}
            className="w-11 h-11 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-100 transition-all shadow-sm"
          >
            <Pencil className="w-5 h-5" />
          </button>
          <button className="w-11 h-11 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-all shadow-sm">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* 
          ========================================================================
          LEFT SIDE: CORE DETAILS
          ======================================================================== 
        */}
        <div className="md:col-span-8 space-y-8">
          
          {/* TOP METRICS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Annual Premium", value: client.premium || "$0", icon: CreditCard, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Insurance Line", value: client.policy, icon: Shield, color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Days Remaining", value: "142 Days", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-[24px] border border-gray-100 p-5 shadow-sm">
                <div className={`w-8 h-8 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon className="w-4 h-4" />
                </div>
                <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-[16px] font-black text-gray-900 tracking-tight">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* POLICY DATA */}
          <section className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
            <h3 className="text-[17px] font-bold text-gray-900 mb-8 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-400" />
              Policy Specification
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
              {[
                { label: "Carrier / Provider", value: "Premium Insurance Co." },
                { label: "Policy Number", value: "POL-0992-BX2" },
                { label: "Effective Date", value: "Oct 12, 2024" },
                { label: "Expiration Date", value: "Oct 12, 2025" },
                { label: "Billing Cycle", value: "Annual / Full Pay" },
                { label: "Agent of Record", value: "Current User" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] font-black text-gray-300 uppercase tracking-widest mb-1.5">{item.label}</p>
                  <p className="text-[14px] font-bold text-gray-800">{item.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* AGENT NOTES */}
          <section className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
            <h3 className="text-[17px] font-bold text-gray-900 mb-4">Internal Profile Notes</h3>
            <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
              Client preferred contact via email for non-urgent matters. Looking into expanding their coverage to umbrella liability in Q4. History of on-time premium payments for the past 4 cycles.
            </p>
          </section>
        </div>

        {/* 
          ========================================================================
          RIGHT SIDE: CONTACT & TIMELINE
          ======================================================================== 
        */}
        <div className="md:col-span-4 space-y-6">
          
          {/* CONTACT CARD */}
          <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
            <h3 className="text-[15px] font-bold text-gray-900 mb-6">Contact Channels</h3>
            <div className="space-y-4">
              <button className="w-full flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 hover:border-gray-100 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Email Address</p>
                  <p className="text-[13px] font-bold text-gray-900 truncate">{client.email}</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 hover:border-gray-100 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Primary Phone</p>
                  <p className="text-[13px] font-bold text-gray-900">{client.phone || "+1 (234) 567 890"}</p>
                </div>
              </button>
            </div>
          </div>

          {/* ACTIVITY LOG */}
          <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
            <h3 className="text-[15px] font-bold text-gray-900 mb-6">Policy Event Log</h3>
            <div className="space-y-8 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-50">
              {[
                { event: "Policy Renewal", date: "Jan 12, 2026", status: "Success" },
                { event: "Payment Received", date: "Dec 15, 2025", status: "Success" },
                { event: "Document Uploaded", date: "Nov 20, 2025", status: "Neutral" },
              ].map((log, i) => (
                <div key={i} className="flex gap-4 relative z-10">
                  <div className={`w-4 h-4 rounded-full border-4 border-white shadow-sm mt-1 flex-shrink-0 ${
                    log.status === 'Success' ? 'bg-emerald-500' : 'bg-gray-300'
                  }`} />
                  <div>
                    <p className="text-[13px] font-bold text-gray-900 leading-none">{log.event}</p>
                    <p className="text-[11px] text-gray-400 font-medium mt-1.5">{log.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DELETE PROFILE DANGER ZONE */}
          <button 
            onClick={handleDelete}
            className="w-full py-4 text-rose-500 text-[13px] font-bold hover:bg-rose-50 rounded-2xl transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Delete Client Profile
          </button>
        </div>
      </div>

      {/* 
        ========================================================================
        ACTION BAR (FLOATING)
        ======================================================================== 
      */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 p-6 z-50 shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <button className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center hover:bg-blue-100 transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
              <MessageSquare className="w-5 h-5" />
            </button>
          </div>
          
          <button
            onClick={handleRenew}
            disabled={isRenewing}
            className="flex-1 max-w-sm h-14 bg-gray-900 text-white rounded-2xl font-bold text-[14px] shadow-xl shadow-gray-900/20 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isRenewing ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <RefreshCw className="w-5 h-5" />
            )}
            Initiate Policy Renewal
          </button>
        </div>
      </div>
    </div>
  );
}
