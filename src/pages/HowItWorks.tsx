import { useNavigate } from "react-router";


export default function HowItWorks() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-100 text-gray-900 bg-white">
      {/* Floating Navigation */}
      <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <div className="bg-gradient-to-r from-emerald-50/90 via-purple-50/90 to-orange-50/90 backdrop-blur-md shadow-[0_8px_30px_-5px_rgba(0,0,0,0.1)] border border-white/60 rounded-full w-full max-w-[1200px] px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-9 h-9 bg-[#0ea5e9] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-base" style={{ fontFamily: "'Outfit', sans-serif" }}>Z</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Zoe Agents
            </span>
          </div>
          <nav className="hidden md:flex gap-10">
            <span onClick={() => navigate("/features")} className="text-[15px] font-medium text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">Features</span>
            <span onClick={() => navigate("/how-it-works")} className="text-[15px] font-bold text-gray-900 cursor-pointer transition-colors">How It Works</span>
            <span onClick={() => navigate("/pricing")} className="text-[15px] font-medium text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">Pricing</span>
          </nav>
          <div className="flex items-center gap-6">
            <button onClick={() => navigate("/login")} className="text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Sign in
            </button>
            <button onClick={() => navigate("/login")} className="px-6 py-3 bg-[#0ea5e9] text-white text-[15px] font-semibold rounded-full hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/30">
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-48 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto w-full text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-50 text-[13px] font-bold tracking-[0.15em] text-orange-600 mb-10 uppercase shadow-sm">
          <div className="w-2 h-2 rounded-full bg-orange-500"></div>
          SIMPLE ONBOARDING
        </div>
        <h1 className="text-6xl sm:text-[6.5rem] font-black tracking-[-0.02em] text-[#1e1b4b] mb-8 leading-[1.05]" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Up and running in <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">minutes.</span>
        </h1>
        <p className="mt-2 text-[24px] text-gray-600 max-w-4xl mx-auto mb-14 leading-relaxed font-medium">
          Import your existing book of business and let our AI categorize your policies instantly.
        </p>
      </main>
    </div>
  );
}
