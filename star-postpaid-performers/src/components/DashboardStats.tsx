import React from "react";
import { Users, Wifi, Award, TrendingUp, Calendar, Zap } from "lucide-react";
import { CompetitionStats, CompetitionSettings } from "../types";
import { getDaysRemaining } from "../utils";

interface DashboardStatsProps {
  stats: CompetitionStats;
  settings: CompetitionSettings;
}

export default function DashboardStats({ stats, settings }: DashboardStatsProps) {
  const daysLeft = getDaysRemaining(settings.endDate);
  
  // Dynamic company completion percentage towards a global collective target (e.g. cumulative target of all staff)
  const collectiveGoal = stats.totalStaff * settings.targetCount;
  const collectivePercent = collectiveGoal > 0 
    ? Math.min(100, Math.round((stats.totalConnections / collectiveGoal) * 100)) 
    : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        
        {/* Metric 1: Total Staff */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:border-slate-700/60 hover:bg-slate-900/60">
          <div className="absolute right-4 top-4 text-slate-700/50">
            <Users className="h-8 w-8" />
          </div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
            Active Competitors
          </p>
          <p className="mt-2 font-sans text-3xl font-extrabold text-white">
            {stats.totalStaff}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Sales stars active in field
          </p>
        </div>

        {/* Metric 2: Total Connections */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:border-amber-500/20 hover:bg-slate-900/60">
          <div className="absolute right-4 top-4 text-amber-500/30">
            <Wifi className="h-8 w-8 animate-pulse" />
          </div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Connections
          </p>
          <p className="mt-2 font-mono text-3xl font-black text-amber-400">
            {stats.totalConnections}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Mobile postpaid total EOD
          </p>
        </div>

        {/* Metric 3: Achieved Goal */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/20 hover:bg-slate-900/60">
          <div className="absolute right-4 top-4 text-emerald-400/30">
            <Award className="h-8 w-8" />
          </div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
            Qualified Heroes
          </p>
          <p className="mt-2 font-sans text-3xl font-extrabold text-emerald-400">
            {stats.achievedTargetCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Reached 60+ prize tier! 🎁
          </p>
        </div>

        {/* Metric 4: Days Remaining */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:border-blue-500/20 hover:bg-slate-900/60">
          <div className="absolute right-4 top-4 text-blue-400/30">
            <Calendar className="h-8 w-8" />
          </div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
            Competition Duration
          </p>
          <p className="mt-2 font-sans text-3xl font-extrabold text-blue-400">
            {daysLeft} {daysLeft === 1 ? "Day" : "Days"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Remaining until end of day
          </p>
        </div>

      </div>

      {/* Aggregate Group progress card */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-400">
              <Zap className="h-3 w-3 fill-amber-400" />
              Company Campaign Progress
            </span>
            <h3 className="mt-2 font-sans text-lg font-bold text-white">
              Softlogic Collective Sales Acceleration Chart
            </h3>
            <p className="text-sm text-slate-400">
              National sales milestone tracker: We've locked in{" "}
              <span className="font-bold text-amber-400">{stats.totalConnections}</span> out of a unified staff capacity of{" "}
              <span className="text-slate-300 font-semibold">{collectiveGoal}</span> postpaid accounts!
            </p>
          </div>
          <div className="text-right md:shrink-0">
            <span className="font-mono text-3xl font-black text-white">{collectivePercent}%</span>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Active Conversion rate</p>
          </div>
        </div>

        {/* Company Progress Bar */}
        <div className="mt-4 relative h-3 w-full rounded-full bg-slate-800 overflow-hidden">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-500 transition-all duration-1000"
            style={{ width: `${collectivePercent}%` }}
          />
        </div>
        
        <div className="mt-3 flex justify-between text-xs text-slate-500">
          <span>0 connections</span>
          <span>Average connections/person: <strong className="text-slate-400">{stats.averageConnections}</strong></span>
          <span>{collectiveGoal} combined target</span>
        </div>
      </div>
    </div>
  );
}
