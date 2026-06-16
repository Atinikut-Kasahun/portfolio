"use client";
import React, { useState } from "react";
import { FolderKanban, FileText, Link2, ArrowRight, User, Save, Loader2, Check, X } from "lucide-react";
import Link from "next/link";
import { SiteConfig } from "@/lib/data";
import { apiFetch } from "@/lib/api";

interface DashboardProps {
  config: SiteConfig;
}

export default function ClientDashboard({ config }: DashboardProps) {
  const [about, setAbout] = useState(config.about || "");
  const [footerText, setFooterText] = useState(config.footerText || "");
  const [profile, setProfile] = useState({
    name: config.name || "",
    title: config.title || "",
    tagline: config.tagline || "",
  });
  const [savingAbout, setSavingAbout] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingFooter, setSavingFooter] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const stats = [
    {
      label: "Total Projects",
      value: config.projects.length,
      icon: FolderKanban,
      href: "/admin/projects",
      color: "text-teal-400",
      bg: "bg-teal-500/10 border-teal-500/20",
    },
    {
      label: "Social Links",
      value: config.socialLinks.length,
      icon: Link2,
      href: "/admin/footer",
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20",
    },
    {
      label: "Resume",
      value: config.resumePath ? "Uploaded" : "Missing",
      icon: FileText,
      href: "/admin/resume",
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/20",
    },
  ];

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleSaveAbout() {
    setSavingAbout(true);
    try {
      const res = await apiFetch("/about", {
        method: "PUT",
        body: JSON.stringify({ about }),
      });
      if (res.ok) {
        showToast("About section updated!");
      } else {
        showToast("Failed to update.", "error");
      }
    } catch {
      showToast("An error occurred.", "error");
    } finally {
      setSavingAbout(false);
    }
  }

  async function handleSaveProfile() {
    setSavingProfile(true);
    try {
      const res = await apiFetch("/profile", {
        method: "PUT",
        body: JSON.stringify(profile),
      });
      if (res.ok) {
        showToast("Profile section updated!");
      } else {
        showToast("Failed to update.", "error");
      }
    } catch {
      showToast("An error occurred.", "error");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleSaveFooter() {
    setSavingFooter(true);
    try {
      const res = await apiFetch("/footer", {
        method: "PUT",
        body: JSON.stringify({ footerText }),
      });
      if (res.ok) {
        showToast("Footer text updated!");
      } else {
        showToast("Failed to update.", "error");
      }
    } catch {
      showToast("An error occurred.", "error");
    } finally {
      setSavingFooter(false);
    }
  }

  return (
    <>
      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[9999] flex items-center gap-3 px-4 py-3 sm:px-6 sm:py-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold shadow-2xl backdrop-blur-md transition-all duration-500 ease-out w-[calc(100%-2rem)] sm:w-auto max-w-sm sm:max-w-none ${
          toast.type === "success"
            ? "bg-[#0d1530]/90 border border-teal-500/40 text-teal-300"
            : "bg-[#0d1530]/90 border border-red-500/40 text-red-300"
        }`}>
          <div className={`shrink-0 p-1.5 rounded-full ${toast.type === "success" ? "bg-teal-500/20" : "bg-red-500/20"}`}>
            {toast.type === "success" ? <Check size={16} className="text-teal-400 sm:w-[18px] sm:h-[18px]" /> : <X size={16} className="text-red-400 sm:w-[18px] sm:h-[18px]" />}
          </div>
          <span className="truncate">{toast.msg}</span>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group flex items-center justify-between p-6 bg-[#0d1530] border border-slate-800 rounded-2xl hover:border-slate-600 transition-all duration-200"
            >
              <div>
                <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-100">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl border ${stat.bg} flex items-center justify-center`}>
                <Icon size={22} className={stat.color} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Profile Section Editor */}
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
           <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
             <User size={16} className="text-blue-400" />
             Header Profile
           </h3>
           <button
             onClick={handleSaveProfile}
             disabled={savingProfile}
             className="flex items-center justify-center w-full sm:w-auto gap-2 bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-lg text-xs transition-all shadow-lg shadow-blue-500/20"
           >
             {savingProfile ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
             {savingProfile ? "Saving..." : "Save Changes"}
           </button>
        </div>
        <div className="bg-[#0d1530] border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 ml-1">Full Name</label>
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                placeholder="Name"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 ml-1">Job Title</label>
              <input
                value={profile.title}
                onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                placeholder="Fullstack Developer"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 ml-1">Tagline</label>
            <input
              value={profile.tagline}
              onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
              placeholder="Tagline"
            />
          </div>
        </div>
      </div>

      {/* About Me Section Editor */}
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
           <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
             <User size={16} className="text-teal-400" />
             About Me Section
           </h3>
           <button
             onClick={handleSaveAbout}
             disabled={savingAbout}
             className="flex items-center justify-center w-full sm:w-auto gap-2 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-900 font-bold px-4 py-2 rounded-lg text-xs transition-all shadow-lg shadow-teal-500/20"
           >
             {savingAbout ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
             {savingAbout ? "Saving..." : "Save Changes"}
           </button>
        </div>
        <div className="bg-[#0d1530] border border-slate-800 rounded-2xl p-6">
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            rows={10}
            placeholder="Write your story..."
            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-300 text-sm leading-relaxed placeholder-slate-600 focus:outline-none focus:border-teal-500/50 transition-colors resize-none mb-3"
          />
          <p className="text-[10px] text-slate-500 flex items-center gap-1">
            <Check size={10} className="text-teal-400" />
            Use double newlines to separate paragraphs.
          </p>
        </div>
      </div>

      {/* Footer Title Section Editor */}
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
           <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
             <FileText size={16} className="text-purple-400" />
             Footer Brand Statement
           </h3>
           <button
             onClick={handleSaveFooter}
             disabled={savingFooter}
             className="flex items-center justify-center w-full sm:w-auto gap-2 bg-purple-500 hover:bg-purple-400 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-lg text-xs transition-all shadow-lg shadow-purple-500/20"
           >
             {savingFooter ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
             {savingFooter ? "Saving..." : "Save Changes"}
           </button>
        </div>
        <div className="bg-[#0d1530] border border-slate-800 rounded-2xl p-6">
          <textarea
            value={footerText}
            onChange={(e) => setFooterText(e.target.value)}
            rows={3}
            placeholder="Crafting impactful digital experiences..."
            className="w-full bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-purple-500/50 transition-colors resize-none mb-2"
          />
          <p className="text-[10px] text-slate-500 flex items-center gap-1">
            <Check size={10} className="text-purple-400" />
            This statement appears at the very bottom of your portfolio.
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-widest flex items-center gap-2">
          <ArrowRight size={16} className="text-teal-400" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Add New Project", href: "/admin/projects", desc: "Showcase your latest work" },
            { label: "Update Resume", href: "/admin/resume", desc: "Upload a new PDF version" },
            { label: "Edit Social Links", href: "/admin/footer", desc: "Update GitHub, LinkedIn, Telegram" },
            { label: "View Portfolio", href: "/", desc: "See how your portfolio looks", external: true },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              target={action.external ? "_blank" : undefined}
              className="flex items-center justify-between p-5 bg-[#0d1530] border border-slate-800 rounded-xl hover:border-teal-500/30 hover:bg-slate-800/50 transition-all duration-200 group"
            >
              <div>
                <p className="text-sm font-semibold text-slate-200 group-hover:text-teal-400 transition-colors">{action.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{action.desc}</p>
              </div>
              <ArrowRight size={16} className="text-slate-600 group-hover:text-teal-400 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
