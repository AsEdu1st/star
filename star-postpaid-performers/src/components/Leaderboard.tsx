import React from "react";
import { Trophy, Award, MapPin, Sparkles } from "lucide-react";
import { StaffMember, CompetitionSettings } from "../types";
import { getInitials, getAvatarColorScheme } from "../utils";
import { motion } from "motion/react";

interface LeaderboardProps {
  staff: StaffMember[];
  settings: CompetitionSettings;
}

export default function Leaderboard({ staff, settings }: LeaderboardProps) {
  // Sort staff descending by postpaid connection counts
  const sortedStaff = [...staff].sort((a, b) => b.count - a.count);
  const maxCount = sortedStaff[0]?.count || 1;

  // Render podiun top 3 differently for custom layout if they exist
  const top1 = sortedStaff[0];
  const top2 = sortedStaff[1];
  const top3 = sortedStaff[2];

  return (
    <div className="space-y-8">
      {/* 🏆 Section Theme Banner */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-indigo-950/20 via-slate-900/40 to-indigo-950/20 p-6 text-center select-none">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20 animate-bounce">
          <Trophy className="h-7 w-7" />
        </div>
        <h2 className="mt-3 font-sans text-xl font-extrabold text-white">Softlogic Outstanding Performers</h2>
        <p className="mt-1 text-sm text-slate-400">
          Ranked in real-time by total Mobile Postpaid connections. Target score is{" "}
          <strong className="text-amber-400 font-bold">{settings.targetCount}</strong> activations.
        </p>
      </div>

      {/* 🚀 Podium Top 3 Board */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Second Place (Podium left on desktop) */}
        {top2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="order-2 flex flex-col items-center justify-end rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-center shadow-lg md:order-1"
          >
            <div className="relative">
              {top2.img ? (
                <img
                  src={top2.img}
                  alt={top2.name}
                  className="h-20 w-20 rounded-full border-4 border-slate-400 object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-slate-400 bg-slate-900 text-lg font-bold text-slate-300">
                  {getInitials(top2.name)}
                </div>
              )}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-slate-400 px-3 py-0.5 text-xs font-bold text-slate-950 select-none">
                🥈 2nd Rank
              </span>
            </div>
            <h3 className="mt-5 text-base font-bold text-white truncate w-full">{top2.name}</h3>
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1 mt-1">
              <MapPin className="h-3 w-3 text-slate-400" /> {top2.branch}
            </p>
            <div className="mt-4 rounded-xl bg-slate-900/80 px-4 py-2 border border-slate-800">
              <span className="font-mono text-2xl font-black text-slate-300">{top2.count}</span>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Postpaid Activations</span>
            </div>
          </motion.div>
        )}

        {/* Champion (Podium Center) */}
        {top1 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-1 flex flex-col items-center justify-end rounded-3xl border-2 border-amber-400/40 bg-gradient-to-b from-slate-900/60 to-amber-950/10 p-8 text-center shadow-amber-400/5 shadow-2xl md:order-2 md:-translate-y-4"
          >
            <div className="relative">
              {top1.img ? (
                <img
                  src={top1.img}
                  alt={top1.name}
                  className="h-28 w-28 rounded-full border-4 border-amber-400 object-cover shadow-lg"
                />
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-amber-400 bg-amber-950/20 text-2xl font-black text-amber-400 shadow-md">
                  {getInitials(top1.name)}
                </div>
              )}
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 px-4 py-1 text-xs font-black text-slate-950 shadow-md select-none">
                <Sparkles className="h-3 w-3 shrink-0" />
                🥇 CHAMPION
              </span>
            </div>
            <h3 className="mt-6 text-lg font-black text-amber-300 truncate w-full">{top1.name}</h3>
            <p className="text-xs text-amber-500/80 flex items-center justify-center gap-1 mt-1 font-semibold">
              <MapPin className="h-3 w-3" /> {top1.branch}
            </p>
            <div className="mt-4 rounded-xl bg-amber-400/10 px-5 py-2.5 border border-amber-400/20">
              <span className="font-mono text-3xl font-black text-white">{top1.count}</span>
              <span className="text-[10px] text-amber-400 uppercase block font-bold tracking-wider">Postpaid Leader</span>
            </div>
          </motion.div>
        )}

        {/* Third Place (Podium Right) */}
        {top3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="order-3 flex flex-col items-center justify-end rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-center shadow-lg"
          >
            <div className="relative">
              {top3.img ? (
                <img
                  src={top3.img}
                  alt={top3.name}
                  className="h-20 w-20 rounded-full border-4 border-amber-700 object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-amber-700 bg-amber-950/20 text-lg font-bold text-amber-700">
                  {getInitials(top3.name)}
                </div>
              )}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-amber-700 px-3 py-0.5 text-xs font-bold text-white select-none">
                🥉 3rd Rank
              </span>
            </div>
            <h3 className="mt-5 text-base font-bold text-white truncate w-full">{top3.name}</h3>
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1 mt-1">
              <MapPin className="h-3 w-3 text-slate-400" /> {top3.branch}
            </p>
            <div className="mt-4 rounded-xl bg-slate-900/80 px-4 py-2 border border-slate-800">
              <span className="font-mono text-2xl font-black text-amber-600">{top3.count}</span>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Postpaid Activations</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* 📋 Scrollable Table List */}
      <div className="overflow-hidden rounded-2xl border border-slate-850 bg-slate-950/40 backdrop-blur-md">
        <div className="border-b border-slate-900 bg-slate-900/20 px-6 py-4">
          <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-slate-400">
            Complete Leaderboard Rankings
          </h3>
        </div>

        <div className="divide-y divide-slate-900/60">
          {sortedStaff.map((s, index) => {
            const rank = index + 1;
            const percentOfLead = Math.max(5, Math.ceil((s.count / maxCount) * 100));
            const colorPreset = getAvatarColorScheme(s.id);
            const hitsTarget = s.count >= settings.targetCount;

            return (
              <motion.div
                key={s.id}
                layout
                className={`flex items-center gap-4 px-6 py-4 transition-all duration-150 group hover:bg-slate-900/30 ${
                  hitsTarget ? "bg-amber-400/[0.01]" : ""
                }`}
              >
                {/* Seed index rank */}
                <div className="flex h-8 w-10 items-center justify-center font-sans font-extrabold text-sm">
                  {rank === 1 ? (
                    <span className="text-xl">🥇</span>
                  ) : rank === 2 ? (
                    <span className="text-xl">🥈</span>
                  ) : rank === 3 ? (
                    <span className="text-xl">🥉</span>
                  ) : (
                    <span className="text-slate-500">#{rank}</span>
                  )}
                </div>

                {/* Avatar miniature */}
                <div className="relative shrink-0">
                  {s.img ? (
                    <img
                      src={s.img}
                      alt={s.name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full border border-slate-800 object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const fallback = e.currentTarget.nextSibling as HTMLDivElement;
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                  ) : null}
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold ${colorPreset.bg} ${colorPreset.text} ${colorPreset.border}`}
                    style={s.img ? { display: "none" } : undefined}
                  >
                    {getInitials(s.name)}
                  </div>
                </div>

                {/* Name / Branch Info block */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                      {s.name}
                    </span>
                    {hitsTarget && (
                      <span className="rounded-full bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-400/20 flex items-center gap-0.5">
                        <Award className="h-2.5 w-2.5 shrink-0" /> Target Met
                      </span>
                    )}
                  </div>
                  <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="h-3 w-3 shrink-0" /> {s.branch}
                  </span>
                </div>

                {/* Relative score representation slider */}
                <div className="hidden w-40 shrink-0 md:block">
                  <div className="h-1.5 w-full rounded-full bg-slate-900 border border-slate-800/20 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        hitsTarget ? "bg-amber-400" : "bg-blue-500"
                      }`}
                      style={{ width: `${percentOfLead}%` }}
                    />
                  </div>
                </div>

                {/* connection counts */}
                <div className="text-right">
                  <span className={`font-mono text-2xl font-black ${hitsTarget ? "text-amber-400" : "text-white"}`}>
                    {s.count}
                  </span>
                  <p className="text-[9px] uppercase tracking-wider font-semibold text-slate-500">Postpaid</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
