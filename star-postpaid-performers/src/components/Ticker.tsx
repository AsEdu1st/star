import React from "react";
import { Sparkles, Trophy, Award } from "lucide-react";

interface TickerProps {
  title: string;
  targetCount: number;
}

export default function Ticker({ title, targetCount }: TickerProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 py-2 font-sans font-bold text-slate-900 shadow-md">
      <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap text-sm tracking-wider">
        <span className="mx-6 flex items-center gap-1.5 uppercase">
          <Trophy className="h-4.5 w-4.5 tracking-tight text-blue-900" aria-hidden="true" />
          {title} — Softlogic International PVT LTD
        </span>
        <span className="mx-6 text-slate-800">|</span>
        <span className="mx-6 flex items-center gap-1.5 uppercase">
          <Sparkles className="h-4.5 w-4.5 text-blue-900" aria-hidden="true" />
          Target: {targetCount} Mobile Postpaid Connections before deadline!
        </span>
        <span className="mx-6 text-slate-800">|</span>
        <span className="mx-6 flex items-center gap-1.5 uppercase">
          <Award className="h-4.5 w-4.5 text-blue-900" aria-hidden="true" />
          Hit {targetCount}+ to unlock spectacular reward packages! 🏆
        </span>
        <span className="mx-6 text-slate-800">|</span>
        <span className="mx-6 flex items-center gap-1.5 uppercase">
          Every postpaid connection brings you closer to super stardom! 🔥
        </span>
        
        {/* Mirror scroll for uninterrupted carousel wrapping */}
        <span className="mx-6 flex items-center gap-1.5 uppercase">
          <Trophy className="h-4.5 w-4.5 text-blue-900" aria-hidden="true" />
          {title} — Softlogic International PVT LTD
        </span>
        <span className="mx-6 text-slate-800">|</span>
        <span className="mx-6 flex items-center gap-1.5 uppercase">
          <Sparkles className="h-4.5 w-4.5 text-blue-900" aria-hidden="true" />
          Target: {targetCount} Mobile Postpaid Connections before deadline!
        </span>
        <span className="mx-6 text-slate-800">|</span>
        <span className="mx-6 flex items-center gap-1.5 uppercase">
          <Award className="h-4.5 w-4.5 text-blue-900" aria-hidden="true" />
          Hit {targetCount}+ to unlock spectacular reward packages! 🏆
        </span>
      </div>
    </div>
  );
}
