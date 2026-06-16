import React from "react";
import { MapPin, Trophy, ShieldAlert, ArrowUpRight, Flame, Target } from "lucide-react";
import { StaffMember, CompetitionSettings } from "../types";
import { getDaysRemaining, getConnectionsNeededPerDay, getInitials, getAvatarColorScheme } from "../utils";
import { motion } from "motion/react";

interface StaffCardProps {
  member: StaffMember;
  settings: CompetitionSettings;
  rank: number;
  key?: string;
}

export default function StaffCard({ member, settings, rank }: StaffCardProps) {
  const daysRemaining = getDaysRemaining(settings.endDate);
  const needed = Math.max(0, settings.targetCount - member.count);
  const perDayNeeded = getConnectionsNeededPerDay(member.count, settings.targetCount, daysRemaining);
  const percent = Math.min(100, Math.round((member.count / settings.targetCount) * 100));
  
  const isQualified = member.count >= settings.targetCount;
  const avatarColors = getAvatarColorScheme(member.id);

  // Styling helpers based on progress values
  let progressColorClass = "from-red-500 to-rose-500 shadow-red-500/20";
  let statusBadgeColor = "bg-rose-500/10 text-rose-400 border-rose-500/30";
  let statusIconText = "Needs Focus";
  
  if (percent >= 100) {
    progressColorClass = "from-amber-400 via-yellow-400 to-amber-500 shadow-yellow-500/30 animate-pulse";
    statusBadgeColor = "bg-amber-400/15 text-yellow-400 border-amber-400/40";
    statusIconText = "Qualified!";
  } else if (percent >= 75) {
    progressColorClass = "from-emerald-500 to-teal-500 shadow-emerald-500/20";
    statusBadgeColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    statusIconText = "Almost there!";
  } else if (percent >= 40) {
    progressColorClass = "from-amber-500 to-orange-500 shadow-amber-500/20";
    statusBadgeColor = "bg-amber-500/10 text-amber-400 border-amber-500/25";
    statusIconText = "Pacing steady";
  }

  // Rank podium labels/colors
  const getRankBadgeContent = () => {
    switch (rank) {
      case 1:
        return { label: "🥇 1st", style: "bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 border-yellow-300 font-extrabold shadow-yellow-500/20 shadow-md" };
      case 2:
        return { label: "🥈 2nd", style: "bg-slate-300 text-slate-900 border-white font-extrabold" };
      case 3:
        return { label: "🥉 3rd", style: "bg-amber-700 text-white border-amber-600 font-extrabold" };
      default:
        return { label: `#${rank}`, style: "bg-slate-800/80 text-slate-400 border-slate-700 font-medium" };
    }
  };

  const rankBadge = getRankBadgeContent();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-slate-950/80 p-5 backdrop-blur-md transition-all duration-300 ${
        isQualified 
          ? "border-amber-400/50 shadow-lg shadow-amber-500/10 glass-glow-gold" 
          : "border-slate-800 shadow-sm hover:border-slate-700/80 hover:bg-slate-950"
      }`}
    >
      {/* Target Met Sparkle Ribbon */}
      {isQualified && (
        <div className="absolute -right-12 -top-12 h-24 w-24 rotate-45 bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-500 shadow-lg" />
      )}

      {/* Top section: Profile, Name, Branch, Rank */}
      <div>
        <div className="flex items-start justify-between gap-3">
          {/* Avatar Area */}
          <div className="relative shrink-0">
            {member.img ? (
              <img
                src={member.img}
                alt={member.name}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-14 w-14 rounded-full border-2 border-slate-800 object-cover shadow-inner hover:scale-105 transition-transform duration-200"
                onError={(e) => {
                  // Fallback to initial avatar if image fails to load
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget.nextSibling as HTMLDivElement;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
            ) : null}
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-full border text-base font-bold select-none ${avatarColors.bg} ${avatarColors.text} ${avatarColors.border} ${avatarColors.glow} shadow-sm`}
              style={member.img ? { display: "none" } : undefined}
            >
              {getInitials(member.name)}
            </div>
            
            {/* Online/Active Live Dot */}
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-emerald-400" />
          </div>

          {/* Name & Branch Metadata */}
          <div className="flex-1 min-w-0 pr-3">
            <h4 className="truncate font-sans text-base font-bold tracking-tight text-white hover:text-amber-400 transition-colors duration-150">
              {member.name}
            </h4>
            <span className="mt-1 inline-flex items-center gap-1 rounded bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-slate-400 border border-slate-800/60 leading-none">
              <MapPin className="h-3 w-3 text-red-400 shrink-0" />
              {member.branch}
            </span>
          </div>

          {/* Leaderboard Rank Label */}
          <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${rankBadge.style}`}>
            {rankBadge.label}
          </span>
        </div>

        {/* Progress Tracker Slider */}
        <div className="mt-6">
          <div className="flex items-center justify-between font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
            <span>Progress to Goal</span>
            <span className={isQualified ? "text-amber-400 font-extrabold" : "text-white"}>
              {percent}%
            </span>
          </div>
          
          <div className="mt-2 h-2.5 w-full rounded-full bg-slate-900 border border-slate-800/40 p-0.5 overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out shadow-xs ${progressColorClass}`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Numeric stats grid (Connections vs Still Needed) */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-900 bg-slate-950/40 p-3 text-center">
            <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-500">Connections</span>
            <span className="mt-1 font-mono text-xl font-bold text-amber-400">{member.count}</span>
          </div>
          <div className="rounded-xl border border-slate-900 bg-slate-950/40 p-3 text-center">
            <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-500">Remaining</span>
            <span className={`mt-1 font-mono text-xl font-bold ${needed === 0 ? "text-emerald-400" : "text-rose-400"}`}>
              {needed}
            </span>
          </div>
        </div>
      </div>

      {/* Daily pacing instruction & target action */}
      <div className="mt-5 pt-4 border-t border-slate-900">
        {isQualified ? (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs">
            <span className="flex items-center gap-1.5 font-sans font-bold text-amber-400">
              <Trophy className="h-4 w-4 fill-amber-400 shrink-0" />
              REWARD EARNED!
            </span>
            <span className="font-semibold text-slate-400">Elite Level</span>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                Required pacing:
              </span>
              <span className="font-mono font-extrabold text-white">
                {perDayNeeded} <span className="text-[10px] text-slate-500">/ day</span>
              </span>
            </div>
            
            {/* Motivational message badge */}
            <div className={`mt-1 inline-flex w-full items-center justify-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold ${statusBadgeColor}`}>
              <Target className="h-3.5 w-3.5 shrink-0" />
              <span>
                {needed <= 5 
                  ? "Sprint finish! Just " + needed + " left!" 
                  : perDayNeeded > 12 
                  ? "Epic hustle required per day!" 
                  : "Needs " + perDayNeeded + " per day to achieve 60"}
              </span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
