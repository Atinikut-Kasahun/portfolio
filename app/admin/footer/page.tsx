"use client";
import { useState, useEffect } from "react";
import { Github, Linkedin, Send, Globe, Save, Check, X, Plus, Trash2 } from "lucide-react";
import ConfirmModal from "@/components/ConfirmModal";

interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  github: <Github size={16} />,
  linkedin: <Linkedin size={16} />,
  telegram: <Send size={16} />,
  globe: <Globe size={16} />,
};

const ICON_OPTIONS = ["github", "linkedin", "telegram", "globe"];

export default function AdminFooterPage() {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [footerText, setFooterText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [linkToDelete, setLinkToDelete] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/footer")
      .then((r) => r.json())
      .then((data) => {
        setSocialLinks(data.socialLinks || []);
        setFooterText(data.footerText || "");
        setLoading(false);
      });
  }, []);

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function updateLink(index: number, field: keyof SocialLink, value: string) {
    setSocialLinks((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  }

  function addLink() {
    setSocialLinks((prev) => [...prev, { name: "", href: "", icon: "globe" }]);
  }

  function removeLink(index: number) {
    setLinkToDelete(index);
    setIsDeleteModalOpen(true);
  }

  function confirmedRemoveLink() {
    if (linkToDelete === null) return;
    setSocialLinks((prev) => prev.filter((_, i) => i !== linkToDelete));
    setLinkToDelete(null);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/footer", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ socialLinks, footerText }),
      });
      if (res.ok) {
        showToast("Footer links saved!");
      } else {
        showToast("Failed to save.", "error");
      }
    } catch {
      showToast("An error occurred.", "error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="text-center py-20 text-slate-500">Loading...</div>;

  return (
    <div>
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmedRemoveLink}
        title="Remove Social Link"
        message="Are you sure you want to remove this social link?"
        confirmText="Remove Link"
        isDanger={true}
      />
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-xl ${
          toast.type === "success"
            ? "bg-teal-500/10 border border-teal-500/30 text-teal-400"
            : "bg-red-500/10 border border-red-500/30 text-red-400"
        }`}>
          {toast.type === "success" ? <Check size={16} /> : <X size={16} />}
          {toast.msg}
        </div>
      )}

      <div className="mb-8 flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-1">Content</p>
          <h2 className="text-3xl font-bold text-slate-100">Footer & Social Links</h2>
          <p className="mt-1 text-slate-500 text-sm">Manage your social media links and footer text.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-900 font-semibold px-4 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-teal-500/20"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Social Links */}
      <div className="bg-[#0d1530] border border-slate-800 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-slate-100">Social Links</h3>
          <button
            onClick={addLink}
            className="flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors"
          >
            <Plus size={14} />
            Add Link
          </button>
        </div>

        <div className="space-y-3">
          {socialLinks.map((link, i) => (
            <div key={i} className="flex items-center gap-3">
              {/* Icon picker */}
              <select
                value={link.icon}
                onChange={(e) => updateLink(i, "icon", e.target.value)}
                className="w-32 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-300 text-sm focus:outline-none focus:border-teal-500 transition-colors"
              >
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {/* Name */}
              <input
                value={link.name}
                onChange={(e) => updateLink(i, "name", e.target.value)}
                placeholder="Name (e.g. GitHub)"
                className="w-36 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
              />
              {/* URL */}
              <input
                value={link.href}
                onChange={(e) => updateLink(i, "href", e.target.value)}
                placeholder="https://..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
              />
              {/* Preview */}
              <div className="w-8 h-8 flex items-center justify-center text-slate-400">
                {ICON_MAP[link.icon] || <Globe size={16} />}
              </div>
              {/* Delete */}
              <button
                onClick={() => removeLink(i)}
                className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Text */}
      <div className="bg-[#0d1530] border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-semibold text-slate-100 mb-4">Footer Text</h3>
        <textarea
          value={footerText}
          onChange={(e) => setFooterText(e.target.value)}
          rows={3}
          placeholder="Footer attribution text..."
          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors resize-none"
        />
        <p className="text-xs text-slate-600 mt-2">This appears at the bottom of your portfolio page.</p>
      </div>
    </div>
  );
}
