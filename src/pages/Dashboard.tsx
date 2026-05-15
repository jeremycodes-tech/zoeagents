import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { 
  Plus, 
  Search, 
  ChevronRight, 
  Send,
  ArrowUpRight,
  Filter,
  ArrowRight,
  TrendingUp,
  Clock,
  Briefcase,
  Sparkles,
  Heart,
  Car,
  Home,
  Activity,
  AlertCircle,
  MessageCircle,
  Zap
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";

import PortfolioChart from "@/components/PerformanceChart";
import { useAuth } from "@/hooks/useAuth";
import { dataService } from "@/lib/data-service";
import { whatsappService } from "@/lib/whatsapp-service";

interface DashboardStats {
  activePortfolio: number;
  renewalsDue: number;
  atRisk: number;
  protectedValue: string;
  churnRisk: number;
  newBusiness: string;
  productionGoal: string;
  portfolioHealth: Record<string, string | number>[];
  serviceQueue: { id: string; client: string; type: string; priority: string; status: string; deadline: string }[];
  intelligenceBrief: Record<string, unknown>[];
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSeeding, setIsSeeding] = useState(false);
  const [agentPhone, setAgentPhone] = useState("");

  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    try {
      const profile = await dataService.getProfile(user?.id);
      if (profile?.whatsapp_number) {
        setAgentPhone(profile.whatsapp_number);
      }

      const [clients, operations, snapshots, insights] = await Promise.all([
        dataService.listClients({ userId: user?.id }),
        dataService.listServiceOperations({ userId: user?.id }),
        dataService.listPortfolioSnapshots({ userId: user?.id }),
        dataService.listIntelligenceInsights({ userId: user?.id })
      ]);

      const totalPremium = clients.reduce((acc: number, c) => acc + (Number(c.premium) || 0), 0);
      
      setStats({
        activePortfolio: clients.length,
        renewalsDue: operations.length,
        atRisk: clients.filter((c) => c.status === 'At Risk').length,
        protectedValue: `$${(totalPremium / 1000).toFixed(1)}k`,
        churnRisk: clients.length > 0 ? Math.round((clients.filter((c) => c.status === 'At Risk').length / clients.length) * 100) : 0,
        newBusiness: clients.filter((c) => {
          const date = new Date(c.created_at || new Date());
          const now = new Date();
          return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        }).length.toString(),
        productionGoal: "84%", // Placeholder for a real goal calculation
        portfolioHealth: snapshots,
        serviceQueue: operations,
        intelligenceBrief: insights
      });
    } catch (err) {
      console.error("Dashboard init error:", err);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchStats();
    }
  }, [user, fetchStats]);

  const handleSeed = async () => {
    if (!user?.id) return;
    setIsSeeding(true);
    try {
      await dataService.seedDatabase(user.id);
      fetchStats();
    } catch (err) {
      console.error("Seeding failed:", err);
    } finally {
      setIsSeeding(false);
    }
  };

  if (isLoading && !stats) {
    return (
      <div className="w-full max-w-[1400px] mx-auto p-10">
        <div className="h-10 bg-gray-50 animate-pulse rounded-2xl w-64 mb-4" />
        <div className="h-6 bg-gray-50 animate-pulse rounded-2xl w-96 mb-10" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-64 bg-gray-50 animate-pulse rounded-[40px]" />
          <div className="h-64 bg-gray-50 animate-pulse rounded-[40px]" />
          <div className="h-64 bg-gray-50 animate-pulse rounded-[40px]" />
        </div>
      </div>
    );
  }

  // EMPTY STATE (NO DATA IN SUPABASE OR LOAD FAILED)
  if (!isLoading && (!stats || stats.activePortfolio === 0)) {
    return (
      <div className="w-full max-w-[1400px] mx-auto min-h-[70vh] flex flex-col items-center justify-center p-10">
        <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mb-8">
          <Sparkles className="w-10 h-10 text-blue-500" />
        </div>
        <h1 className="text-[32px] font-black text-black tracking-tight text-center">Ready for Real Intelligence?</h1>
        <p className="text-[16px] text-gray-400 font-medium mt-4 text-center max-w-md">
          Your Supabase database is connected but empty. You can start by adding a new record or initialize with sample intelligence.
        </p>
        <div className="flex gap-4 mt-10">
          <button 
            onClick={() => navigate("/clients/new")}
            className="h-14 px-8 bg-black text-white rounded-2xl text-[14px] font-black hover:bg-gray-900 transition-all shadow-xl shadow-black/10"
          >
            Add First Client
          </button>
          <button 
            onClick={handleSeed}
            disabled={isSeeding}
            className="h-14 px-8 bg-blue-50 text-blue-600 rounded-2xl text-[14px] font-black hover:bg-blue-100 transition-all disabled:opacity-50"
          >
            {isSeeding ? "Initializing..." : "Seed System Data"}
          </button>
        </div>
      </div>
    );
  }

  const filteredQueue = (stats?.serviceQueue || []).filter((t) => 
    t.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-[1400px] mx-auto pb-20 px-2">
      {/* 
        ========================================================================
        DYNAMIC HEADER
        ======================================================================== 
      */}
      <div className="mb-10 pt-4">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[48px] font-black text-black tracking-tighter leading-none"
        >
          Good morning, {user?.name?.split(' ')[0] || "Agent"}
        </motion.h1>
        <p className="text-[16px] text-gray-400 font-medium mt-3">
          Agency Command Center • Monitoring {stats?.activePortfolio || 0} Active Risk Profiles.
        </p>
      </div>

      {/* 
        ========================================================================
        TOP GRID (3 COLUMNS)
        ======================================================================== 
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* CARD 1: PORTFOLIO VALUE */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-4 bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-black text-gray-400 uppercase tracking-[0.15em]">Protected Assets</span>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 rounded-full">
                <span className="text-[11px] font-black">USD</span>
                <ChevronRight className="w-3 h-3 text-gray-400" />
              </div>
            </div>
            <h2 className="text-[36px] font-black text-black tracking-tighter leading-tight">{stats?.protectedValue || "$0.00"}</h2>
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex items-center text-emerald-500 font-bold text-[12px]">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> 5.2%
              </div>
              <span className="text-[12px] text-gray-400 font-medium">Portfolio Retention Peak</span>
            </div>
          </div>

          <div className="flex gap-3 mt-10">
            <button 
              onClick={() => navigate("/clients/new")}
              className="flex-1 h-14 bg-black text-white rounded-2xl text-[14px] font-black flex items-center justify-center gap-2 hover:bg-gray-900 transition-all shadow-xl shadow-black/10"
            >
              <Plus className="w-4 h-4" /> New Record
            </button>
            <button 
              onClick={() => navigate("/notifications")}
              className="flex-1 h-14 bg-gray-50 text-gray-900 rounded-2xl text-[14px] font-black flex items-center justify-center gap-2 hover:bg-gray-100 transition-all"
            >
              <Send className="w-4 h-4" /> Broadcast
            </button>
          </div>

          <div className="mt-10 pt-10 border-t border-gray-50">
            <p className="text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] mb-5">Exposure Breakdown</p>
            <div className="flex items-center gap-8">
              {[
                { label: 'Life', val: '$8.2M', color: 'bg-indigo-500', icon: Heart },
                { label: 'Auto', val: '$3.1M', color: 'bg-emerald-500', icon: Car },
                { label: 'Home', val: '$1.1M', color: 'bg-amber-500', icon: Home }
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${item.color}`} />
                  <div>
                    <p className="text-[11px] font-black text-black leading-none mb-1">{item.label}</p>
                    <p className="text-[10px] text-gray-400 font-bold">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CARD 2: MULTI-COLOR STAT GRID (2X2) */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          {[
            { label: 'Urgent Renewals', val: stats?.churnRisk || '0', trend: '+12%', color: 'bg-[#8B5CF6]', text: 'text-white', sub: 'text-purple-100', icon: Clock, accent: 'bg-white/10' },
            { label: 'Underwriting', val: '24', trend: '-5%', color: 'bg-[#3B82F6]', text: 'text-white', sub: 'text-blue-100', icon: Briefcase, accent: 'bg-white/10' },
            { label: 'New Business', val: '12', trend: '+8%', color: 'bg-[#10B981]', text: 'text-white', sub: 'text-emerald-100', icon: TrendingUp, accent: 'bg-white/10' },
            { label: 'Active Claims', val: '8', trend: '+4%', color: 'bg-[#EC4899]', text: 'text-white', sub: 'text-pink-100', icon: AlertCircle, accent: 'bg-white/10' }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * i }}
              className={`${item.color} rounded-[40px] p-7 flex flex-col justify-between shadow-xl shadow-black/5 border border-white/10`}
            >
              <div className="flex justify-between items-start">
                <span className={`text-[11px] font-black uppercase tracking-[0.15em] ${item.sub}`}>{item.label}</span>
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center ${item.accent}`}>
                  <item.icon className={`w-4 h-4 ${item.text}`} />
                </div>
              </div>
              <div className="mt-4">
                <p className={`text-[32px] font-black ${item.text} tracking-tighter`}>{item.val}</p>
                <p className={`text-[11px] font-bold mt-1 ${item.sub} opacity-80 uppercase tracking-widest`}>
                  {item.trend} <span className="text-[9px] ml-1 opacity-50">Trend</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CARD 3: ANALYTICS (BLUE THEME) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-4 bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm"
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h3 className="text-[18px] font-black text-black tracking-tight">Retention Analytics</h3>
              <p className="text-[12px] text-gray-400 font-medium mt-1">Consistency over last 6 periods</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <Activity className="w-5 h-5 text-indigo-500" />
            </div>
          </div>
          <PortfolioChart 
            data={stats?.portfolioHealth || []} 
            dataKey="health" 
            color="#3B82F6"
            yAxisFormatter={(v) => `${v}%`}
          />
        </motion.div>

      </div>

      {/* 
        ========================================================================
        BOTTOM GRID (2 COLUMNS)
        ======================================================================== 
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT BOTTOM: PROGRESS & CARDS */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* PRODUCTION PIPELINE (BLUE) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[14px] font-black text-black uppercase tracking-[0.15em]">Production Pipeline</h3>
              <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black">70% ACHIEVED</div>
            </div>
            <div className="w-full h-4 bg-gray-50 rounded-full overflow-hidden p-1 border border-gray-100">
              <div className="h-full bg-blue-500 rounded-full w-[70%] shadow-lg shadow-blue-500/30 transition-all duration-1000" />
            </div>
            <div className="flex justify-between mt-5">
              <span className="text-[12px] font-black text-black">{stats?.newBusiness || "$0"} <span className="text-gray-300 font-bold ml-1">Current</span></span>
              <span className="text-[12px] font-black text-gray-300 uppercase tracking-widest">{stats?.productionGoal || "$0"} Goal</span>
            </div>
          </motion.div>

          {/* PRIORITY RENEWALS */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[14px] font-black text-black uppercase tracking-[0.15em]">Priority Renewals</h3>
              <button 
                onClick={() => navigate("/clients")}
                className="text-[11px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all"
              >
                Access CRM <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="flex gap-4">
              <div 
                onClick={() => navigate("/clients")}
                className="flex-1 bg-[#0f172a] rounded-[28px] p-6 relative overflow-hidden aspect-[1.5/1] flex flex-col justify-between cursor-pointer group shadow-2xl transition-transform hover:scale-[1.02]"
              >
                <div className="flex justify-between items-start">
                  <div className="px-2.5 py-1 bg-white/10 rounded-lg text-[9px] text-white font-black uppercase tracking-widest backdrop-blur-md">Tier I Account</div>
                  <Sparkles className="w-4 h-4 text-white opacity-40" />
                </div>
                <div>
                  <p className="text-[15px] text-white font-black tracking-tight">Alice Thompson</p>
                  <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest mt-1">Exp: Oct 2026</p>
                </div>
              </div>
              <div 
                onClick={() => navigate("/clients")}
                className="flex-1 bg-[#EC4899] rounded-[28px] p-6 relative overflow-hidden aspect-[1.5/1] flex flex-col justify-between shadow-xl shadow-pink-500/20 cursor-pointer group transition-transform hover:scale-[1.02]"
              >
                <div className="flex justify-between items-start">
                  <div className="px-2.5 py-1 bg-white/20 rounded-lg text-[9px] text-white font-black uppercase tracking-widest backdrop-blur-md">VIP Review</div>
                  <Heart className="w-4 h-4 text-white opacity-40" />
                </div>
                <div>
                  <p className="text-[15px] text-white font-black tracking-tight">Robert Wilson</p>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Exp: Nov 2026</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* MAIN BOTTOM: SERVICE INTELLIGENCE TABLE */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden"
        >
          <div className="p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-50">
            <div>
              <h3 className="text-[20px] font-black text-black tracking-tight">Active Intelligence Queue</h3>
              <p className="text-[13px] text-gray-400 font-medium mt-1">Operational records requiring administrative input</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                <input 
                  type="text" 
                  placeholder="Filter by name, type, or status..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-11 pr-5 py-3 bg-gray-50 border-none rounded-2xl text-[14px] font-medium focus:ring-2 focus:ring-blue-500/20 transition-all min-w-[280px]"
                />
              </div>
              <button 
                onClick={() => whatsappService.sendBatchBriefing(agentPhone, filteredQueue)}
                className="h-12 px-6 flex items-center gap-2 bg-indigo-600 text-white rounded-2xl text-[13px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
              >
                <Zap className="w-4 h-4 fill-white" />
                Batch Shadow Brief
              </button>
              <button className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-2xl text-gray-400 hover:text-black transition-all">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/30">
                  <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Record ID</th>
                  <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Operation</th>
                  <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Priority</th>
                  <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                  <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Lifecycle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50/50">
                {filteredQueue.map((task, i: number) => (
                  <tr key={task.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer" onClick={() => navigate("/clients")}>
                    <td className="px-10 py-7 text-[12px] font-black text-gray-300">#SYS-{1000 + task.id}</td>
                    <td className="px-10 py-7">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                          i === 0 ? 'bg-blue-50 text-blue-500' :
                          i === 1 ? 'bg-purple-50 text-purple-500' :
                          'bg-emerald-50 text-emerald-500'
                        } shadow-sm group-hover:scale-110 transition-transform`}>
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[15px] font-black text-black block">{task.client}</span>
                          <span className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">{task.type} Insurance</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-7">
                      <span className={`text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider ${
                        task.priority === 'High' || task.priority === 'Critical' ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-blue-500'
                      }`}>{task.priority}</span>
                    </td>
                    <td className="px-10 py-7">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          task.status.includes('Signature') || task.status.includes('Overdue') ? 'bg-rose-500 shadow-rose-200' :
                          task.status.includes('Review') || task.status.includes('Underwriting') ? 'bg-blue-500 shadow-blue-200' : 'bg-emerald-500 shadow-emerald-200'
                        } shadow-lg animate-pulse`} />
                        <span className="text-[13px] font-black text-gray-600">{task.status}</span>
                      </div>
                    </td>
                    <td className="px-10 py-7">
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest">{task.deadline}</span>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            whatsappService.sendAgentBriefing(agentPhone, task.client, task.priority, task.status);
                          }}
                          className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-indigo-100 active:scale-90"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>

      {/* COMPACT FLOATING ACTION (+ ADD NEW) */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/clients/new")}
        className="fixed bottom-10 right-10 bg-black text-white px-6 py-4 rounded-3xl font-black text-[14px] shadow-2xl shadow-black/40 flex items-center gap-3 z-50 group transition-all"
      >
        <Plus className="w-5 h-5" strokeWidth={3} />
        <span className="tracking-tight uppercase tracking-widest text-[12px]">Add New</span>
      </motion.button>
    </div>
  );
}
