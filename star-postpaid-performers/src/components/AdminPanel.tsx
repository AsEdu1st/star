import React, { useState, useEffect } from "react";
import { Lock, Unlock, Eye, EyeOff, Loader, Plus, Trash2, Edit2, Pencil, Calendar, Save, Check, RefreshCw } from "lucide-react";
import { StaffMember, CompetitionSettings } from "../types";
import { getInitials } from "../utils";

interface AdminPanelProps {
  staff: StaffMember[];
  settings: CompetitionSettings;
  onUpdateStaff: (updatedStaff: StaffMember[]) => void;
  onUpdateSettings: (updatedSettings: CompetitionSettings) => void;
  triggerConfetti: () => void;
}

export default function AdminPanel({
  staff,
  settings,
  onUpdateStaff,
  onUpdateSettings,
  triggerConfetti,
}: AdminPanelProps) {
  // Login Gate State
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [restrictedUntil, setRestrictedUntil] = useState<number | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState(0);

  // CRUID & Modal States
  const [editMemberId, setEditMemberId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");

  // Form Fields values
  const [formName, setFormName] = useState("");
  const [formBranch, setFormBranch] = useState("");
  const [formCount, setFormCount] = useState(0);
  const [formImg, setFormImg] = useState("");

  // Settings Panel fields values
  const [settingsTitle, setSettingsTitle] = useState(settings.title);
  const [settingsTarget, setSettingsTarget] = useState(settings.targetCount);
  const [settingsEndDate, setSettingsEndDate] = useState(settings.endDate);
  const [isSavingsSettings, setIsSavingSettings] = useState(false);
  const [settingsFeedback, setSettingsFeedback] = useState("");

  // Handler for dynamic Lockout timer
  useEffect(() => {
    if (!restrictedUntil) return;

    const timer = setInterval(() => {
      const now = Date.now();
      const diff = restrictedUntil - now;
      if (diff <= 0) {
        setRestrictedUntil(null);
        setSecondsRemaining(0);
        setFailedAttempts(0);
        setLoginError("");
      } else {
        setSecondsRemaining(Math.ceil(diff / 1000));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [restrictedUntil]);

  // Authenticate user
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (restrictedUntil && Date.now() < restrictedUntil) {
      setLoginError(`Lockout active. Try again in ${secondsRemaining}s.`);
      return;
    }

    if (password === "Softlogic2025") {
      setIsAuthenticated(true);
      setLoginError("");
      setPassword("");
      triggerConfetti();
    } else {
      const nextFail = failedAttempts + 1;
      setFailedAttempts(nextFail);
      
      if (nextFail >= 5) {
        const lockoutTime = Date.now() + 30000; // 30 seconds
        setRestrictedUntil(lockoutTime);
        setSecondsRemaining(30);
        setLoginError("Too many failed attempts. Locked for 30 seconds.");
      } else {
        setLoginError(`Incorrect password. ${5 - nextFail} attempts remaining.`);
      }
    }
  };

  // Quick increment/decrement postpaid activation counts
  const handleCountChange = (memberId: string, delta: number) => {
    const updated = staff.map((s) => {
      if (s.id === memberId) {
        const nextCount = Math.max(0, s.count + delta);
        // If they just hit the target, trigger confetti!
        if (nextCount >= settings.targetCount && s.count < settings.targetCount) {
          setTimeout(() => triggerConfetti(), 100);
        }
        return { ...s, count: nextCount };
      }
      return s;
    });
    onUpdateStaff(updated);
  };

  // Immediate table input update
  const handleDirectCountInput = (memberId: string, val: string) => {
    const parsed = parseInt(val) || 0;
    const clean = Math.max(0, parsed);
    const updated = staff.map((s) => {
      if (s.id === memberId) {
        if (clean >= settings.targetCount && s.count < settings.targetCount) {
          setTimeout(() => triggerConfetti(), 100);
        }
        return { ...s, count: clean };
      }
      return s;
    });
    onUpdateStaff(updated);
  };

  // Open Modal for Add/Edit
  const handleOpenModal = (mode: "add" | "edit", member?: StaffMember) => {
    setModalMode(mode);
    if (mode === "edit" && member) {
      setEditMemberId(member.id);
      setFormName(member.name);
      setFormBranch(member.branch);
      setFormCount(member.count);
      setFormImg(member.img || "");
    } else {
      setEditMemberId(null);
      setFormName("");
      setFormBranch("Colombo 03");
      setFormCount(0);
      setFormImg("");
    }
    setIsModalOpen(true);
  };

  // Save Modal Form
  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formBranch.trim()) return;

    if (modalMode === "edit" && editMemberId) {
      // Edit mode
      const updated = staff.map((s) => {
        if (s.id === editMemberId) {
          if (formCount >= settings.targetCount && s.count < settings.targetCount) {
            setTimeout(() => triggerConfetti(), 100);
          }
          return {
            ...s,
            name: formName.trim(),
            branch: formBranch.trim(),
            count: formCount,
            img: formImg.trim() || undefined,
          };
        }
        return s;
      });
      onUpdateStaff(updated);
    } else {
      // Add mode
      const newMember: StaffMember = {
        id: Date.now().toString(),
        name: formName.trim(),
        branch: formBranch.trim(),
        count: formCount,
        img: formImg.trim() || undefined,
      };
      onUpdateStaff([...staff, newMember]);
      if (formCount >= settings.targetCount) {
        setTimeout(() => triggerConfetti(), 100);
      }
    }

    setIsModalOpen(false);
  };

  // Delete staff member
  const handleDeleteMember = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove ${name} from the competition?`)) {
      const filtered = staff.filter((s) => s.id !== id);
      onUpdateStaff(filtered);
    }
  };

  // Save Settings panel
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    setSettingsFeedback("");

    setTimeout(() => {
      onUpdateSettings({
        title: settingsTitle,
        targetCount: settingsTarget,
        endDate: settingsEndDate,
        companyName: "Softlogic International PVT LTD",
      });
      setIsSavingSettings(false);
      setSettingsFeedback("Campaign configuration updated successfully!");
      setTimeout(() => setSettingsFeedback(""), 4000);
    }, 600);
  };

  // Reset database to defaults
  const handleResetDefaults = () => {
    if (window.confirm("This will reset all connection counts and load default competitors. Unsaved changes will be lost. Continue?")) {
      localStorage.removeItem("star_postpaid_leaderboard_staff");
      localStorage.removeItem("star_postpaid_leaderboard_settings");
      window.location.reload();
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[500px] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-2xl text-center select-none">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shadow-md">
            <Lock className="h-7 w-7" />
          </div>

          <h2 className="mt-6 text-xl font-black text-white">Manager Autonomic Access</h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            This workspace panel is restricted to Softlogic administrative managers and supervisor staff.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-8 space-y-4">
            {loginError && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs font-semibold text-red-400">
                {loginError}
              </div>
            )}

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={restrictedUntil !== null}
                placeholder="Enter workspace credentials"
                className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3.5 pr-11 text-sm text-white placeholder-slate-500 outline-hidden focus:border-amber-400/50 focus:ring-1 focus:ring-amber-500/20 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={restrictedUntil !== null}
              className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 py-3.5 text-center text-sm font-bold text-slate-950 cursor-pointer shadow-md hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              Verify Credentials
            </button>
          </form>

          <p className="mt-4 text-[11px] font-medium text-slate-500">
            Hint: Workspace default password is <strong className="text-slate-400">Softlogic2025</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 select-none">
      {/* Admin header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-900 pb-6">
        <div>
          <span className="inline-flex items-center gap-1 rounded bg-emerald-400/10 px-2 py-0.5 text-xs font-bold text-emerald-400 border border-emerald-400/20">
            <Unlock className="h-3 w-3" /> Management Session Active
          </span>
          <h2 className="mt-1 font-sans text-2xl font-extrabold text-white">Scoreboard Supervisor Suite</h2>
          <p className="text-sm text-slate-400">Add staff, insert connections, and modify target metrics.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:self-center">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="flex items-center gap-1 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2.5 text-xs font-bold text-red-400 hover:bg-red-500/10 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Direct Reset System
          </button>
          <button
            type="button"
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-800 cursor-pointer"
          >
            Lock Dashboard
          </button>
          <button
            type="button"
            onClick={() => handleOpenModal("add")}
            className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-4 py-2.5 text-xs font-bold text-slate-950 cursor-pointer shadow-sm"
          >
            <Plus className="h-4 w-4" /> Add Competitor
          </button>
        </div>
      </div>

      {/* Grid of Main Admin controls */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Settings Form Column */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-slate-850 bg-slate-950/40 p-6 backdrop-blur-md">
            <div className="flex items-center gap-2 text-white">
              <Calendar className="h-4.5 w-4.5 text-amber-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Campaign Configuration</h3>
            </div>

            <form onSubmit={handleSaveSettings} className="mt-6 space-y-4">
              {settingsFeedback && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <Check className="h-4 w-4" />
                  {settingsFeedback}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase">Competition Label</label>
                <input
                  type="text"
                  required
                  value={settingsTitle}
                  onChange={(e) => setSettingsTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-850 bg-slate-900/60 px-3 py-2 text-sm text-white focus:border-amber-400/40 focus:ring-1 focus:ring-amber-500/10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase">Target Connections Count</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={settingsTarget}
                  onChange={(e) => setSettingsTarget(parseInt(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-850 bg-slate-900/60 px-3 py-2 text-sm text-white focus:border-amber-400/40"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase">Competition Target Date (EOD)</label>
                <input
                  type="date"
                  required
                  value={settingsEndDate}
                  onChange={(e) => setSettingsEndDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-850 bg-slate-900/60 px-3 py-2 text-sm text-white focus:border-amber-400/40"
                />
              </div>

              <button
                type="submit"
                disabled={isSavingsSettings}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-3 text-sm font-bold text-white border border-slate-800 cursor-pointer shadow-xs hover:bg-slate-850 disabled:opacity-50"
              >
                {isSavingsSettings ? (
                  <Loader className="h-4 w-4 animate-spin text-amber-400" />
                ) : (
                  <Save className="h-4 w-4 text-amber-400" />
                )}
                Save Settings
              </button>
            </form>
          </div>
        </div>

        {/* Database List Table */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-slate-850 bg-slate-950/40 backdrop-blur-md">
            <div className="overflow-x-auto">
              <table className="w-full table-auto border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-900 bg-slate-900/30 text-xs font-black uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Star Staff Name</th>
                    <th className="px-4 py-4">Branch</th>
                    <th className="px-4 py-4 text-center">Postpaid Score</th>
                    <th className="px-4 py-4 text-center">Increment Tweak</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60">
                  {staff.map((s) => {
                    const initials = getInitials(s.name);
                    const qualified = s.count >= settings.targetCount;
                    return (
                      <tr key={s.id} className="text-sm font-medium hover:bg-slate-900/10">
                        {/* Name Column */}
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            {s.img ? (
                              <img
                                src={s.img}
                                alt={s.name}
                                className="h-9 w-9 shrink-0 rounded-full object-cover border border-slate-800"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                  const fallback = e.currentTarget.nextSibling as HTMLDivElement;
                                  if (fallback) fallback.style.display = "flex";
                                }}
                              />
                            ) : null}
                            <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-amber-400 border border-slate-700 sm:flex">
                              {initials}
                            </div>
                            <div className="min-w-0">
                              <span className="block truncate font-bold text-white hover:text-amber-400">{s.name}</span>
                              {qualified && (
                                <span className="inline-block text-[10px] font-bold text-yellow-400 uppercase tracking-tight">
                                  🏆 Target Achieved
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Branch column */}
                        <td className="px-4 py-3 shrink-0 whitespace-nowrap">
                          <span className="text-xs text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                            {s.branch}
                          </span>
                        </td>

                        {/* count input */}
                        <td className="px-4 py-3 text-center">
                          <input
                            type="number"
                            min={0}
                            value={s.count}
                            onChange={(e) => handleDirectCountInput(s.id, e.target.value)}
                            className="bg-slate-900 border border-slate-800 text-center text-base font-bold font-mono text-white rounded-lg w-16 py-1 pr-1 outline-hidden focus:border-amber-400/40"
                          />
                        </td>

                        {/* Quick tweak adjustments (+1, -1) */}
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleCountChange(s.id, -1)}
                              className="h-7 w-7 rounded-md border border-slate-800 bg-slate-900 font-bold text-slate-400 hover:text-white"
                            >
                              -
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCountChange(s.id, 1)}
                              className="h-7 w-7 rounded-md border border-slate-800 bg-amber-400/10 font-bold text-amber-400 hover:bg-amber-400/20"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        {/* Actions buttons */}
                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              title="Edit Member"
                              onClick={() => handleOpenModal("edit", s)}
                              className="rounded bg-slate-900 border border-slate-850 p-2 text-slate-400 hover:text-amber-400 cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              title="Delete Member"
                              onClick={() => handleDeleteMember(s.id, s.name)}
                              className="rounded bg-slate-900 border border-red-500/10 p-2 text-slate-500 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Overlay for Add/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-xs">
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-6 shadow-2xl">
            <h3 className="font-sans text-lg font-black text-white">
              {modalMode === "add" ? "Register New Competitor" : "Update Profile Details"}
            </h3>

            <form onSubmit={handleSaveMember} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kasun Perera"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-xl border border-slate-850 bg-slate-900 px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase">Location Branch</label>
                <select
                  value={formBranch}
                  onChange={(e) => setFormBranch(e.target.value)}
                  className="w-full rounded-xl border border-slate-850 bg-slate-900 px-3 py-2 text-sm text-white outline-hidden focus:border-amber-400/40"
                >
                  <option value="Colombo 03">Colombo 03</option>
                  <option value="Nugegoda">Nugegoda</option>
                  <option value="Kandy">Kandy</option>
                  <option value="Galle">Galle</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase">Initial Postpaid Count</label>
                <input
                  type="number"
                  min={0}
                  placeholder="0"
                  value={formCount || ""}
                  onChange={(e) => setFormCount(parseInt(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-850 bg-slate-900 px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase">Profile Photo URL (optional)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... or leave blank"
                  value={formImg}
                  onChange={(e) => setFormImg(e.target.value)}
                  className="w-full rounded-xl border border-slate-850 bg-slate-900 px-3 py-2 text-sm text-white"
                />
                
                {/* Real-time profile photo preview */}
                {formImg.trim() && (
                  <div className="mt-2 flex items-center gap-2 rounded-xl bg-slate-900/50 p-2 border border-slate-850">
                    <img
                      src={formImg.trim()}
                      alt="Preview"
                      className="h-10 w-10 rounded-full object-cover border border-slate-800"
                      onError={(e) => {
                        e.currentTarget.style.border = "1px solid #ef4444";
                      }}
                    />
                    <span className="text-xs text-slate-400">Live image preview link</span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end gap-2.5 pt-4 border-t border-slate-900">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:brightness-105"
                >
                  Save Competitor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
