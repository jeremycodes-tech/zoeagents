import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Users, Bell, BarChart3, Shield, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isAnnual, setIsAnnual] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-100 text-gray-900 bg-white">
      {/* Hero Section with built-in Nav */}
      <div className="relative overflow-hidden bg-white flex flex-col pb-24">
        {/* Ambient Background Blur Mixture */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-teal-50/50 via-blue-50/50 to-pink-50/50" />
          <div className="absolute -top-32 -left-16 w-96 h-96 rounded-full bg-teal-200/50 blur-[100px]" />
          <div className="absolute -top-24 -right-16 w-96 h-96 rounded-full bg-fuchsia-200/50 blur-[100px]" />
          <div className="absolute top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-blue-200/50 blur-[100px]" />
        </div>

        {/* Floating Navigation */}
        <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
          <div className="bg-[#0a0a1a] backdrop-blur-md shadow-[0_8px_30px_-5px_rgba(0,0,0,0.4)] border border-white/10 rounded-full w-full max-w-[1200px] px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
              <div className="w-9 h-9 bg-[#1e3a8a] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-base" style={{ fontFamily: "'Outfit', sans-serif" }}>Z</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Zoe Agents
              </span>
            </div>
            <nav className="hidden md:flex gap-32">
              <a href="#platform" className="text-[15px] font-medium text-gray-300 hover:text-white transition-colors">Platform</a>
              <a href="#pulse" className="text-[15px] font-medium text-gray-300 hover:text-white transition-colors">Zoe Pulse</a>
              <a href="#pricing" className="text-[15px] font-medium text-gray-300 hover:text-white transition-colors">Pricing</a>
            </nav>
            <div className="flex items-center gap-6">
              {isAuthenticated ? (
                <button onClick={() => navigate("/dashboard")} className="px-6 py-3 bg-[#1e3a8a] text-white text-[15px] font-semibold rounded-full hover:bg-[#1e40af] transition-colors shadow-lg shadow-blue-900/40 flex items-center gap-2">
                  Dashboard <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <button onClick={() => navigate("/login")} className="text-[15px] font-medium text-gray-300 hover:text-white transition-colors">
                    Sign in
                  </button>
                  <button onClick={() => navigate("/login")} className="px-6 py-3 bg-[#1e3a8a] text-white text-[15px] font-semibold rounded-full hover:bg-[#1e40af] transition-colors shadow-lg shadow-blue-900/40">
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="pt-40 relative z-10 flex flex-col items-center">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-sm text-[13px] font-bold tracking-[0.15em] text-[#0d9488] mb-10 uppercase shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#10b981]"></div>
              ZOE AGENTS 2.0 NOW AVAILABLE
            </div>

            <h1 className="text-6xl sm:text-[6.5rem] font-black tracking-[-0.02em] text-[#1e1b4b] mb-8 max-w-5xl leading-[1.05]" style={{ fontFamily: "'Outfit', sans-serif" }}>
              The smarter way to <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] via-[#64748b] to-[#ec4899]">manage insurance.</span>
            </h1>

            <p className="mt-2 text-[24px] sm:text-[28px] text-gray-600 max-w-5xl mx-auto mb-14 leading-relaxed font-medium">
              Track every client, policy, and renewal deadline all in one beautifully organized workspace built for modern insurance professionals.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button 
                onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")} 
                className="px-10 py-4 bg-[#1e3a8a] text-white text-[17px] font-semibold rounded-full hover:bg-[#1e40af] transition-all shadow-[0_8px_25px_-5px_rgba(30,58,138,0.4)] flex items-center justify-center gap-2"
              >
                {isAuthenticated ? "Go to Dashboard" : "Get started free"} <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-10 py-4 bg-white text-[#0f1e6b] text-[17px] font-semibold rounded-full hover:bg-gray-50 transition-all shadow-[0_4px_15px_-3px_rgba(0,0,0,0.1)] border border-[#1e3a8a]/20">
                Contact Sales
              </button>
            </div>
          </div>

          {/* Dashboard Illustration */}
          <div id="platform" className="w-full max-w-5xl mx-auto px-4 mt-16 relative pt-24 -mt-24">
            {/* Glow effect behind dashboard */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-400/20 to-purple-400/20 blur-3xl rounded-full transform -translate-y-10 scale-95 opacity-50"></div>

            {/* Mockup Container */}
            <div className="relative rounded-[2rem] border border-white/40 bg-white/40 backdrop-blur-xl p-2 shadow-2xl overflow-hidden ring-1 ring-gray-900/5">
              <div className="rounded-[1.5rem] overflow-hidden border border-gray-200/60 bg-white shadow-sm flex flex-col">
                {/* Mockup Header (Mac-like) */}
                <div className="h-12 border-b border-gray-100 bg-gray-50/80 flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                  </div>
                  <div className="mx-auto flex items-center justify-center w-64 h-6 bg-white rounded-md border border-gray-200 text-xs text-gray-400 font-medium shadow-sm">
                    zoe-agents.app
                  </div>
                </div>

                {/* Mockup Body */}
                <div className="flex h-[400px] sm:h-[500px] bg-white text-left">
                  {/* Sidebar */}
                  <div className="w-48 sm:w-64 border-r border-gray-100 bg-gray-50/30 p-4 hidden md:flex flex-col gap-6">
                    <div className="flex items-center gap-2 px-2">
                      <div className="w-6 h-6 bg-[#0ea5e9] rounded flex items-center justify-center">
                        <span className="text-white font-bold text-[10px]">Z</span>
                      </div>
                      <span className="font-bold text-sm text-gray-800">Zoe Agents</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 px-2 py-1.5 bg-white rounded-md shadow-sm border border-gray-100 text-blue-600 text-sm font-medium">
                        <BarChart3 className="w-4 h-4" /> Dashboard
                      </div>
                      <div className="flex items-center gap-2 px-2 py-1.5 text-gray-500 hover:bg-gray-100 rounded-md text-sm font-medium transition-colors">
                        <Users className="w-4 h-4" /> Clients
                      </div>
                      <div className="flex items-center gap-2 px-2 py-1.5 text-gray-500 hover:bg-gray-100 rounded-md text-sm font-medium transition-colors">
                        <Shield className="w-4 h-4" /> Policies
                      </div>
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 p-6 sm:p-8 overflow-hidden flex flex-col gap-6">
                    <div className="flex justify-between items-end">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Good morning, Alex</h3>
                        <p className="text-sm text-gray-500">Here's what's happening with your agency today.</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white shadow-sm"></div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: "Active Policies", value: "1,248", trend: "+12%" },
                        { label: "Upcoming Renewals", value: "34", trend: "This Week" },
                        { label: "Total Premium", value: "$2.4M", trend: "+5.4%" }
                      ].map((stat, i) => (
                        <div key={i} className="p-4 rounded-xl border border-gray-100 bg-white shadow-sm flex flex-col gap-2">
                          <span className="text-xs font-medium text-gray-500">{stat.label}</span>
                          <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                          <span className="text-xs font-medium text-emerald-500 bg-emerald-50 w-fit px-2 py-0.5 rounded-full">{stat.trend}</span>
                        </div>
                      ))}
                    </div>

                    {/* List */}
                    <div className="flex-1 border border-gray-100 rounded-xl shadow-sm overflow-hidden flex flex-col">
                      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                        <span className="text-sm font-bold text-gray-700">Recent Activity</span>
                      </div>
                      <div className="flex-1 p-4 flex flex-col gap-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">JD</div>
                              <div>
                                <div className="text-sm font-bold text-gray-900">John Doe</div>
                                <div className="text-xs text-gray-500">Auto Policy Renewal</div>
                              </div>
                            </div>
                            <div className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-md">Expiring in 5 days</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-grow">

        {/* Features Dashboard Replacement */}
        <section id="pulse" className="py-24 bg-[#f0f1ec]">
          <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden p-10 sm:p-16 relative border border-gray-50">

              {/* Header */}
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 relative flex items-center justify-center">
                    <div className="absolute w-full h-[3px] bg-gray-900 rounded-full rotate-45"></div>
                    <div className="absolute w-full h-[3px] bg-gray-900 rounded-full -rotate-45"></div>
                  </div>
                  <span className="font-bold text-xl tracking-tight text-gray-900" style={{ fontFamily: "'Outfit', sans-serif" }}>Zoe Pulse</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div className="w-11 h-11 rounded-full bg-gray-200 overflow-hidden border border-gray-200">
                    <img src="https://ui-avatars.com/api/?name=Alex&background=random" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="bg-[#111111] hover:bg-black transition-colors text-white px-6 py-3 rounded-full text-[15px] font-semibold flex items-center gap-3 cursor-pointer">
                    Menu
                    <div className="flex flex-col gap-[3px] w-3.5">
                      <div className="h-[2px] bg-white w-full rounded-full"></div>
                      <div className="h-[2px] bg-white w-full rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                <div>
                  <h2 className="text-5xl sm:text-6xl font-medium tracking-tight text-gray-900 mb-2" style={{ letterSpacing: '-0.03em' }}>
                    Hey, Alex!
                  </h2>
                  <h2 className="text-5xl sm:text-6xl font-medium tracking-tight text-gray-900 mb-6" style={{ letterSpacing: '-0.03em' }}>
                    Here's your agency's pulse.
                  </h2>
                  <p className="text-gray-600 text-[19px] leading-relaxed mb-10 max-w-lg">
                    <span className="font-bold text-gray-900">Life Insurance Cross-sells</span> are seeing an unusual surge this month, while <span className="font-bold text-gray-900">Total Premium</span> and <span className="font-bold text-gray-900">Client Retention</span> remain steadily high. Zoe AI has analyzed your portfolio and flagged <span className="font-bold text-gray-900">1</span> growth opportunity.
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-[#e6f5ed] px-5 py-2.5 rounded-full cursor-pointer hover:bg-[#d8efe2] transition-colors">
                      <span className="text-[15px] font-semibold text-[#1e4a38]">Surging</span>
                      <span className="w-7 h-7 rounded-full bg-[#c2e8d5] flex items-center justify-center text-[13px] font-bold text-[#1e4a38]">1</span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#e0e3fa] px-5 py-2.5 rounded-full cursor-pointer hover:bg-[#d4d9f7] transition-colors">
                      <span className="text-[15px] font-semibold text-[#3b419c]">On Track</span>
                      <span className="w-7 h-7 rounded-full bg-[#c4c9f5] flex items-center justify-center text-[13px] font-bold text-[#3b419c]">12</span>
                    </div>
                  </div>
                </div>

                {/* Insurance Bar Chart */}
                <div className="relative h-72 sm:h-auto rounded-3xl overflow-hidden bg-[#f8f9ff] flex flex-col justify-between p-6 group cursor-pointer border border-gray-100">
                  {/* Chart Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Monthly Premiums Collected</p>
                      <p className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Outfit', sans-serif" }}>$2.4M <span className="text-sm font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">↑ 18.4%</span></p>
                    </div>
                    <div className="flex gap-3 text-xs font-semibold text-gray-400">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#1e3a8a] inline-block"></span>Premiums</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>Renewals</span>
                    </div>
                  </div>

                  {/* Bar Chart SVG */}
                  <div className="flex-1 relative">
                    <svg viewBox="0 0 340 160" className="w-full h-full" preserveAspectRatio="none">
                      {/* Grid lines */}
                      {[0, 40, 80, 120, 160].map((y) => (
                        <line key={y} x1="0" y1={y} x2="340" y2={y} stroke="#e5e7eb" strokeWidth="0.5" />
                      ))}

                      {/* Bars - Premiums (navy) */}
                      {[
                        { x: 10,  h: 90,  label: 'Nov' },
                        { x: 65,  h: 110, label: 'Dec' },
                        { x: 120, h: 95,  label: 'Jan' },
                        { x: 175, h: 130, label: 'Feb' },
                        { x: 230, h: 120, label: 'Mar' },
                        { x: 285, h: 150, label: 'Apr' },
                      ].map((bar) => (
                        <g key={bar.x}>
                          <rect x={bar.x} y={160 - bar.h} width="22" height={bar.h} rx="4" fill="#1e3a8a" opacity="0.85" className="hover:opacity-100 transition-opacity" />
                          {/* Renewal bar (slightly offset, lighter) */}
                          <rect x={bar.x + 24} y={160 - bar.h * 0.65} width="14" height={bar.h * 0.65} rx="3" fill="#34d399" opacity="0.7" />
                          <text x={bar.x + 18} y="170" textAnchor="middle" fontSize="8" fill="#9ca3af" fontWeight="600">{bar.label}</text>
                        </g>
                      ))}

                      {/* Trend line */}
                      <polyline
                        points="21,70 76,50 131,65 186,30 241,40 296,10"
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="1.5"
                        strokeDasharray="4,3"
                        opacity="0.6"
                      />
                      {/* Trend line dots */}
                      {[[21,70],[76,50],[131,65],[186,30],[241,40],[296,10]].map(([cx,cy], i) => (
                        <circle key={i} cx={cx} cy={cy} r="2.5" fill="#6366f1" opacity="0.8" />
                      ))}
                    </svg>
                  </div>

                  {/* Bottom label */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-[13px] font-bold text-gray-900 flex items-center gap-2 shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-transform group-hover:scale-105">
                    AI Data Visualisation <ArrowRight className="w-3.5 h-3.5 -rotate-45" />
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-200 pb-0 mb-10 gap-4 mt-6">
                <div className="flex items-center gap-10">
                  <div className="text-gray-900 font-bold text-[16px] border-b-[3px] border-gray-900 pb-4">Agency KPIs</div>
                  <div className="text-gray-400 font-bold text-[16px] pb-4 hover:text-gray-600 cursor-pointer">Producer Stats</div>
                  <div className="text-gray-400 font-bold text-[16px] pb-4 hover:text-gray-600 cursor-pointer">All metrics</div>
                </div>
                <div className="flex items-center gap-3 text-gray-400 pb-4">
                  <div className="w-4 h-4 rounded-full border-[2px] border-gray-300 flex items-center justify-center relative">
                    <div className="w-[3px] h-[3px] bg-gray-300 rounded-full absolute -bottom-[3px] -right-[3px]"></div>
                  </div>
                  <span className="text-[15px] font-medium">Search for metrics</span>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Green Card */}
                <div className="bg-[#e6f5ed] rounded-[2rem] p-7 flex flex-col relative overflow-hidden cursor-pointer transition-transform hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-bold text-[18px] text-gray-900">Life Cross-sells</span>
                    <span className="text-[13px] font-bold text-[#1e4a38] bg-[#c2e8d5] px-3.5 py-1.5 rounded-full">Surging</span>
                  </div>
                  <div className="text-[3rem] font-bold text-gray-900 mb-8 leading-none tracking-tight">
                    142 <span className="text-[1.5rem] font-medium text-gray-700">policies</span>
                  </div>

                  {/* Sparkline */}
                  <div className="h-28 w-full relative mb-8">
                    <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                      <path d="M0,35 Q10,35 20,25 T40,28 T60,18 T80,22 L100,5" fill="none" stroke="#7ebba0" strokeWidth="2" />
                      <line x1="80" y1="0" x2="80" y2="40" stroke="#7ebba0" strokeWidth="1" strokeDasharray="3,3" />
                      <circle cx="100" cy="5" r="3" fill="#7ebba0" />
                    </svg>
                    <div className="absolute right-0 top-0 text-[11px] font-bold text-gray-800 bg-white/50 px-1 rounded">1.6K</div>
                    <div className="absolute left-0 bottom-3 text-[11px] font-bold text-gray-500">1.3K</div>
                  </div>

                  <div className="bg-[#c2e8d5]/80 rounded-2xl p-4 flex justify-between items-center mt-auto hover:bg-[#c2e8d5] transition-colors">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 bg-[#7ebba0] rounded-[6px] flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                      </div>
                      <span className="text-[14px] font-bold text-[#1e4a38]">34% above your monthly average</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#1e4a38]" />
                  </div>
                </div>

                {/* Purple Card 1 */}
                <div className="bg-[#e0e3fa] rounded-[2rem] p-7 flex flex-col cursor-pointer transition-transform hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-bold text-[18px] text-gray-900">Total Premium</span>
                    <span className="text-[13px] font-bold text-[#3b419c] bg-[#c4c9f5] px-3.5 py-1.5 rounded-full">On Track</span>
                  </div>
                  <div className="text-[3rem] font-bold text-gray-900 mb-16 leading-none tracking-tight">
                    $12.4M
                  </div>

                  <div className="mt-auto flex flex-col gap-3">
                    <div className="bg-[#c4c9f5]/60 rounded-2xl p-4 flex justify-between items-center hover:bg-[#c4c9f5] transition-colors">
                      <span className="text-[14px] font-bold text-[#3b419c]">AI Summary</span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-[#3b419c] rounded-full"></div>
                        <div className="w-2 h-2 bg-[#3b419c] rounded-full opacity-60"></div>
                        <div className="w-2 h-2 bg-[#3b419c] rounded-full opacity-30"></div>
                      </div>
                    </div>
                    <div className="bg-[#111111] rounded-2xl p-4 flex justify-between items-center hover:bg-black transition-colors">
                      <span className="text-[14px] font-bold text-white">Data Insights</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M3 17l6-6 4 4 8-8M17 7h4v4" /></svg>
                    </div>
                  </div>
                </div>

                {/* Purple Card 2 */}
                <div className="bg-[#e0e3fa] rounded-[2rem] p-7 flex flex-col cursor-pointer transition-transform hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-bold text-[18px] text-gray-900">Client Retention</span>
                    <span className="text-[13px] font-bold text-[#3b419c] bg-[#c4c9f5] px-3.5 py-1.5 rounded-full">On Track</span>
                  </div>
                  <div className="text-[3rem] font-bold text-gray-900 mb-16 leading-none tracking-tight">
                    96.4%
                  </div>

                  <div className="mt-auto flex flex-col gap-3">
                    <div className="bg-[#c4c9f5]/60 rounded-2xl p-4 flex justify-between items-center hover:bg-[#c4c9f5] transition-colors">
                      <span className="text-[14px] font-bold text-[#3b419c]">AI Summary</span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-[#3b419c] rounded-full"></div>
                        <div className="w-2 h-2 bg-[#3b419c] rounded-full opacity-60"></div>
                        <div className="w-2 h-2 bg-[#3b419c] rounded-full opacity-30"></div>
                      </div>
                    </div>
                    <div className="bg-[#111111] rounded-2xl p-4 flex justify-between items-center hover:bg-black transition-colors">
                      <span className="text-[14px] font-bold text-white">Data Insights</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M3 17l6-6 4 4 8-8M17 7h4v4" /></svg>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-32 bg-[#f4f0fa] rounded-t-[4rem] -mt-16 relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.03)] border-t border-[#ede7f6]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl sm:text-6xl font-medium tracking-tight text-gray-900 mb-6" style={{ letterSpacing: '-0.03em' }}>Pricing that scales with you.</h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">Start for free, then upgrade when you need more power.</p>

              {/* Toggle Switch */}
              <div className="flex items-center justify-center gap-4 mt-12">
                <span className={`text-[15px] transition-colors cursor-pointer ${!isAnnual ? 'font-bold text-gray-900' : 'font-medium text-gray-500'}`} onClick={() => setIsAnnual(false)}>Monthly</span>
                <div
                  className={`w-14 h-8 rounded-full p-1 cursor-pointer flex items-center transition-colors ${isAnnual ? 'bg-[#10b981]' : 'bg-gray-200 hover:bg-gray-300'}`}
                  onClick={() => setIsAnnual(!isAnnual)}
                >
                  <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ease-in-out ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </div>
                <span className={`text-[15px] flex items-center gap-2 transition-colors cursor-pointer ${isAnnual ? 'font-bold text-gray-900' : 'font-medium text-gray-500'}`} onClick={() => setIsAnnual(true)}>
                  Annually
                  <span className="text-xs font-bold text-[#10b981] bg-[#d1fae5] px-2.5 py-1 rounded-full">Save 20%</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {/* Starter Tier */}
              <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-full relative transition-transform hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Starter</h3>
                <p className="text-[15px] text-gray-500 mb-8 leading-relaxed">Perfect for independent agents just starting out.</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-6xl font-bold text-gray-900 tracking-tight" style={{ letterSpacing: '-0.04em' }}>$0</span>
                  <span className="text-gray-500 font-medium">/mo</span>
                </div>
                <button className="w-full py-4 bg-gray-50 hover:bg-gray-100 text-gray-900 rounded-full font-bold text-[15px] transition-colors mb-10 border border-gray-200">Get Started Free</button>

                <div className="space-y-5 flex-grow">
                  {["Up to 50 Clients", "Manual Policy Tracking", "Basic Dashboard", "Standard Email Support"].map((feature, i) => (
                    <div key={i} className="flex items-center gap-4 text-[15px] font-medium text-gray-700">
                      <svg className="w-5 h-5 text-gray-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro Tier (Middle) */}
              <div className="bg-[#111111] rounded-[2.5rem] p-12 shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-gray-800 flex flex-col h-full relative z-10 md:scale-105 transition-transform hover:scale-110">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.15em] whitespace-nowrap shadow-lg shadow-teal-500/30">Most Popular</div>

                <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Pro</h3>
                <p className="text-[15px] text-gray-400 mb-8 leading-relaxed">Everything an independent professional needs.</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-6xl font-bold text-white tracking-tight" style={{ letterSpacing: '-0.04em' }}>${isAnnual ? '39' : '49'}</span>
                  <span className="text-gray-400 font-medium">/mo</span>
                </div>
                <button className="w-full py-4 bg-white hover:bg-gray-200 text-black rounded-full font-bold text-[15px] transition-colors mb-10 shadow-[0_0_20px_rgba(255,255,255,0.1)]">Start Free Trial</button>

                <div className="space-y-5 flex-grow">
                  {["Unlimited Clients", "Smart Reminders (1mo, 2wk, 2d, 12h)", "Advanced AI Analytics", "Priority Support"].map((feature, i) => (
                    <div key={i} className="flex items-center gap-4 text-[15px] font-medium text-gray-300">
                      <svg className="w-5 h-5 text-teal-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Agency Tier */}
              <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-full relative transition-transform hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Agency</h3>
                <p className="text-[15px] text-gray-500 mb-8 leading-relaxed">For growing teams and multi-agent offices.</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-6xl font-bold text-gray-900 tracking-tight" style={{ letterSpacing: '-0.04em' }}>${isAnnual ? '79' : '99'}</span>
                  <span className="text-gray-500 font-medium">/mo</span>
                </div>
                <button className="w-full py-4 bg-gray-50 hover:bg-gray-100 text-gray-900 rounded-full font-bold text-[15px] transition-colors mb-10 border border-gray-200">Start Free Trial</button>

                <div className="space-y-5 flex-grow">
                  {["Multi-Agent Team Access", "Custom Automations", "API & Custom Integrations", "White-label Client Portal"].map((feature, i) => (
                    <div key={i} className="flex items-center gap-4 text-[15px] font-medium text-gray-700">
                      <svg className="w-5 h-5 text-gray-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] text-white pt-24 pb-6 px-6 sm:px-12 flex flex-col relative overflow-hidden rounded-t-[3rem] sm:rounded-t-[4rem]">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 w-full max-w-none text-[16px] sm:text-[17px] uppercase tracking-[0.15em] font-medium leading-relaxed">
          {/* Col 1 */}
          <div>
            <p className="mb-8 text-gray-400">SIGN UP FOR PLATFORM UPDATES,<br />INDUSTRY NEWS & INSIGHTS</p>
            <div className="flex items-center justify-between border-b border-white/30 pb-2 mt-2 cursor-pointer group w-full max-w-[240px]">
              <span className="text-gray-500 group-hover:text-white transition-colors">EMAIL ADDRESS</span>
              <ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-white transition-colors" />
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-3">
            <a href="#features" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-fit group">FEATURES <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" /></a>
            <a href="#pricing" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-fit group">PRICING <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" /></a>
            <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-fit group">HELP CENTER <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" /></a>
          </div>

          {/* Col 3 */}
          <div className="text-gray-400">
            <p>© 2020—2026</p>
            <p>ZOE AGENTS PLATFORM INC.</p>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col gap-3">
            <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-fit group">TERMS & CONDITIONS <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" /></a>
            <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-fit group">PRIVACY POLICY <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" /></a>
            <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-fit group">SECURITY <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" /></a>
          </div>
        </div>

        {/* Massive Typography Logo */}
        <div className="mt-32 md:mt-48 w-full flex justify-center items-end select-none overflow-hidden">
          <h1
            className="text-[16vw] leading-[0.75] font-black tracking-[-0.04em] text-white whitespace-nowrap flex items-center justify-center"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            ZOE AG<span className="inline-flex items-center justify-center relative w-[0.65em] h-[0.75em] mx-[0.03em]"><svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" fill="currentColor"><polygon points="0,0 95,0 0,30" /><polygon points="0,35 70,50 0,65" /><polygon points="0,70 95,100 0,100" /></svg></span>NTS
          </h1>
        </div>
      </footer>
    </div>
  );
}

