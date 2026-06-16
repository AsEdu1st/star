import React, { useState, useEffect, useMemo } from "react";
import { DEFAULT_STAFF, DEFAULT_SETTINGS } from "./data";
import { StaffMember, CompetitionSettings, CompetitionStats } from "./types";
import { Search, Trophy, ShieldAlert, GraduationCap, LayoutDashboard, Sparkles, Award, MapPin } from "lucide-react";
import Ticker from "./components/Ticker";
import DashboardStats from "./components/DashboardStats";
import StaffCard from "./components/StaffCard";
import Leaderboard from "./components/Leaderboard";
import AdminPanel from "./components/AdminPanel";
import AcademyGuide from "./components/AcademyGuide";
import { motion, AnimatePresence } from "motion/react";

// Micro-confetti particle type definition
interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  angle: number;
  size: number;
  color: string;
}

export default function App() {
  // 1. Core Persistent State hooks
  const [staff, setStaff] = useState<StaffMember[]>(() => {
    try {
      const saved = localStorage.getItem("star_postpaid_leaderboard_staff");
      return saved ? JSON.parse(saved) : DEFAULT_STAFF;
    } catch {
      return DEFAULT_STAFF;
    }
  });

  const [settings, setSettings] = useState<CompetitionSettings>(() => {
    try {
      const saved = localStorage.getItem("star_postpaid_leaderboard_settings");
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Write changes to localStorage automatically
  useEffect(() => {
    localStorage.setItem("star_postpaid_leaderboard_staff", JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem("star_postpaid_leaderboard_settings", JSON.stringify(settings));
  }, [settings]);

  // 2. Tab Navigation & Client Filter settings
  const [activeTab, setActiveTab] = useState<"dashboard" | "leaderboard" | "admin" | "academy">("dashboard");
  const [selectedBranch, setSelectedBranch] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"count" | "name" | "needed">("count");

  // Custom Confetti state trigger
  const [confetti, setConfetti] = useState<ConfettiParticle[]>([]);

  // Function to burst visual confetti celebrate star performers
  const triggerConfettiShower = () => {
    const COLORS = ["#F6C90E", "#FFFFFF", "#60A5FA", "#34D399", "#F472B6", "#A78BFA", "#F59E0B"];
    const particlesCount = 80;
    const items: ConfettiParticle[] = [];

    for (let i = 0; i < particlesCount; i++) {
      items.push({
        id: Date.now() + i + Math.random(),
        x: Math.random() * 100, // percentage left
        y: -10 - Math.random() * 20, // offset top
        angle: Math.random() * 360,
        size: 5 + Math.random() * 10,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    setConfetti(items);
    // Clear confetti after 4 seconds
    setTimeout(() => {
      setConfetti([]);
    }, 4500);
  };

  // 3. Compute Stats
  const stats = useMemo<CompetitionStats>(() => {
    if (staff.length === 0) {
      return { totalStaff: 0, totalConnections: 0, achievedTargetCount: 0, averageConnections: 0, topCount: 0 };
    }
    const totalStaff = staff.length;
    const totalConnections = staff.reduce((a, b) => a + b.count, 0);
    const achievedTargetCount = staff.filter((s) => s.count >= settings.targetCount).length;
    const averageConnections = Math.round((totalConnections / totalStaff) * 10) / 10;
    const sorted = [...staff].sort((a, b) => b.count - a.count);
    const topCount = sorted[0]?.count || 0;

    return { totalStaff, totalConnections, achievedTargetCount, averageConnections, topCount };
  }, [staff, settings.targetCount]);

  // Distinct list of available Branches dynamically derived
  const branchesList = useMemo(() => {
    const list = new Set(staff.map((s) => s.branch));
    return ["all", ...Array.from(list)];
  }, [staff]);

  // 4. Compute Filtered & Sorted Staff grid
  const processedStaff = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    // Filter
    let list = staff.filter((s) => {
      const matchesSearch = s.name.toLowerCase().includes(q) || s.branch.toLowerCase().includes(q);
      const matchesBranch = selectedBranch === "all" || s.branch === selectedBranch;
      return matchesSearch && matchesBranch;
    });

    // Sort order
    if (sortBy === "count") {
      list.sort((a, b) => b.count - a.count);
    } else if (sortBy === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "needed") {
      // Sort by pacing, meaning those with more connections needed at top
      list.sort((a, b) => {
        const needA = Math.max(0, settings.targetCount - a.count);
        const needB = Math.max(0, settings.targetCount - b.count);
        return needB - needA;
      });
    }

    return list;
  }, [staff, selectedBranch, searchQuery, sortBy, settings.targetCount]);

  // Derived rank mapping helper
  const memberRankMap = useMemo(() => {
    const sorted = [...staff].sort((a, b) => b.count - a.count);
    const mapping: { [id: string]: number } = {};
    sorted.forEach((member, idx) => {
      mapping[member.id] = idx + 1;
    });
    return mapping;
  }, [staff]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-amber-400 selection:text-slate-900">
      
      {/* 🎉 Real-time Celebration Confetti Layer */}
      <AnimatePresence>
        {confetti.map((c) => (
          <motion.div
            key={c.id}
            initial={{ 
              top: `${c.y}vh`, 
              left: `${c.x}vw`, 
              rotate: 0,
              opacity: 1 
            }}
            animate={{ 
              top: "105vh", 
              left: `${c.x + (Math.random() * 20 - 10)}vw`,
              rotate: c.angle + 720,
              opacity: [1, 1, 0.8, 0]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2, 
              ease: "linear" 
            }}
            className="fixed pointer-events-none z-50 rounded-[2px]"
            style={{
              width: `${c.size}px`,
              height: `${c.size}px`,
              backgroundColor: c.color,
              borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            }}
          />
        ))}
      </AnimatePresence>

      {/* 📣 Marketing stock ticker announcement */}
      <Ticker title={settings.title} targetCount={settings.targetCount} />

      {/* 🧭 Main Corporate Top navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-900 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/10 md:flex">
              <Trophy className="h-5.5 w-5.5 fill-slate-950" />
            </div>
            <div>
              <h1 className="font-sans text-base font-black tracking-tight text-white md:text-lg">
                Star Postpaid Performers
              </h1>
              <p className="text-[11px] font-semibold text-slate-400 tracking-wider">
                {settings.companyName}
              </p>
            </div>
          </div>

          {/* Nav Tab actions */}
          <nav className="flex items-center gap-1.5 md:gap-3">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ring-1 transition-all ${
                activeTab === "dashboard"
                  ? "bg-amber-400/15 text-yellow-400 ring-amber-400/30"
                  : "text-slate-400 ring-transparent hover:bg-slate-900 hover:text-white"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden leading-none sm:inline">Dashboard</span>
            </button>
            
            <button
              onClick={() => setActiveTab("leaderboard")}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ring-1 transition-all ${
                activeTab === "leaderboard"
                  ? "bg-amber-400/15 text-yellow-400 ring-amber-400/30"
                  : "text-slate-400 ring-transparent hover:bg-slate-900 hover:text-white"
              }`}
            >
              <Trophy className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden leading-none sm:inline">Leaderboard</span>
            </button>

            <button
              onClick={() => setActiveTab("admin")}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ring-1 transition-all ${
                activeTab === "admin"
                  ? "bg-amber-400/15 text-yellow-400 ring-amber-400/30"
                  : "text-slate-400 ring-transparent hover:bg-slate-900 hover:text-white"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden leading-none sm:inline">Admin Panel</span>
            </button>

            <button
              onClick={() => setActiveTab("academy")}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ring-1 transition-all ${
                activeTab === "academy"
                  ? "bg-emerald-400/15 text-emerald-400 ring-emerald-400/30"
                  : "text-slate-400 ring-transparent hover:bg-slate-900 hover:text-emerald-400"
              }`}
            >
              <GraduationCap className="h-4.5 w-4.5 shrink-0" />
              <span className="leading-none">Learn 🎓</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        
        {/* ACTIVE TAB: DASHBOARD */}
        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-[fadeInUp_0.3s_ease-out]">
            
            {/* 🌋 Hero Display Panel */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-900 bg-gradient-to-b from-indigo-950/20 via-slate-950 to-slate-950 px-6 py-10 md:px-10">
              <div className="absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-amber-400/5 blur-3xl animate-pulse-slow pointer-events-none" />
              <div className="relative max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-400 border border-amber-400/20">
                  <Sparkles className="h-3.5 w-3.5" /> Live Corporate Challenge
                </span>
                <h2 className="mt-4 font-sans text-3xl font-black text-white md:text-4xl">
                  Postpaid Perfomers Arena ⚡
                </h2>
                <p className="mt-3 text-slate-400 leading-relaxed text-sm md:text-base">
                  Who will achieve <strong className="text-amber-400 font-bold">60 or more</strong> Mobile postpaid connections before the end of day? 
                  The race is active! Monitor daily pacing metrics of your branch staff below.
                </p>
              </div>

              {/* Top statistical summaries */}
              <div className="mt-10">
                <DashboardStats stats={stats} settings={settings} />
              </div>
            </div>

            {/* 🔍 Search, Location Filters & Sorting Tools */}
            <div className="rounded-2xl border border-slate-900 bg-slate-950/40 p-5 space-y-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                
                {/* Search Text field */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search star staff or branch locations..."
                    className="w-full rounded-xl border border-slate-850 bg-slate-900/60 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-hidden focus:border-amber-400/40 focus:ring-1 focus:ring-amber-500/10"
                  />
                </div>

                {/* Sort controller Selector */}
                <div className="flex items-center gap-2 self-start shrink-0">
                  <span className="text-xs font-semibold text-slate-500 uppercase">Sort Order:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="rounded-xl border border-slate-850 bg-slate-900/80 px-3 py-2 text-xs font-bold text-white outline-hidden cursor-pointer hover:border-slate-700 focus:border-amber-400/40"
                  >
                    <option value="count">Highest Connections</option>
                    <option value="needed">Daily Pacing Need</option>
                    <option value="name">Alphabetical (A-Z)</option>
                  </select>
                </div>
              </div>

              {/* Branch Selection Buttons Row */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-900/50">
                {branchesList.map((branch) => (
                  <button
                    key={branch}
                    onClick={() => setSelectedBranch(branch)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      selectedBranch === branch
                        ? "bg-amber-400 text-slate-950 shadow-sm"
                        : "bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-850 hover:text-white"
                    }`}
                  >
                    {branch === "all" ? "🌐 Corporate All" : `📍 ${branch}`}
                  </button>
                ))}
              </div>
            </div>

            {/* 👥 Dynamic Staff Member Cards Board */}
            {processedStaff.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {processedStaff.map((member) => (
                    <StaffCard
                      key={member.id}
                      member={member}
                      settings={settings}
                      rank={memberRankMap[member.id]}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-800 py-16 text-center">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  No matching staff members found
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Try tweaking your filters or search keywords to populate profiles.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ACTIVE TAB: LEADERBOARD */}
        {activeTab === "leaderboard" && (
          <div className="animate-[fadeInUp_0.3s_ease-out]">
            <Leaderboard staff={staff} settings={settings} />
          </div>
        )}

        {/* ACTIVE TAB: ADMIN INTERFACE */}
        {activeTab === "admin" && (
          <div className="animate-[fadeInUp_0.3s_ease-out]">
            <AdminPanel
              staff={staff}
              settings={settings}
              onUpdateStaff={setStaff}
              onUpdateSettings={setSettings}
              triggerConfetti={triggerConfettiShower}
            />
          </div>
        )}

        {/* ACTIVE TAB: ACADEMY LEARNING GUIDE */}
        {activeTab === "academy" && (
          <div className="animate-[fadeInUp_0.3s_ease-out]">
            <AcademyGuide />
          </div>
        )}

      </main>

      {/* 🏁 Corporate standard minimalist footer */}
      <footer className="mt-20 border-t border-slate-900 bg-slate-950/30 py-8 select-none">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
          <p className="text-xs font-bold text-slate-400">
            ⭐ Star Postpaid Performers — Softlogic International PVT LTD
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Powered by modern React, Tailwind CSS, & LocalStorage. Zero server fees, 100% persistent.
          </p>
        </div>
      </footer>
    </div>
  );
}
