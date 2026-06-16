"use client";
import { useState, useRef } from "react";
import { Upload, FileText, Check, X, ExternalLink } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function AdminResumePage() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  }

  async function uploadFile(file: File) {
    if (file.type !== "application/pdf") {
      showToast("Please upload a PDF file only.", "error");
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const res = await apiFetch("/resume", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        showToast("Resume uploaded successfully!");
      } else {
        showToast("Upload failed. Please try again.", "error");
      }
    } catch {
      showToast("An error occurred.", "error");
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  }

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-xl transition-all ${
          toast.type === "success"
            ? "bg-teal-500/10 border border-teal-500/30 text-teal-400"
            : "bg-red-500/10 border border-red-500/30 text-red-400"
        }`}>
          {toast.type === "success" ? <Check size={16} /> : <X size={16} />}
          {toast.msg}
        </div>
      )}

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-1">Content</p>
        <h2 className="text-3xl font-bold text-slate-100">Resume</h2>
        <p className="mt-1 text-slate-500 text-sm">Upload a new PDF to replace the current resume.</p>
      </div>

      {/* Current Resume */}
      <div className="mb-6 flex items-center justify-between p-5 bg-[#0d1530] border border-slate-800 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <FileText size={18} className="text-purple-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-200">resume.pdf</p>
            <p className="text-xs text-slate-500">Current resume file in /public</p>
          </div>
        </div>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs text-teal-400 hover:text-teal-300 font-medium transition-colors"
        >
          <ExternalLink size={14} />
          Preview
        </a>
      </div>

      {/* Upload Area */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center gap-4 p-16 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 ${
          isDragging
            ? "border-teal-500 bg-teal-500/5"
            : "border-slate-700 bg-[#0d1530] hover:border-slate-500 hover:bg-slate-800/30"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={handleFileChange}
        />
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
          isDragging ? "bg-teal-500/10 border border-teal-500/20" : "bg-slate-800 border border-slate-700"
        }`}>
          <Upload size={28} className={isDragging ? "text-teal-400" : "text-slate-500"} />
        </div>

        {uploading ? (
          <div className="text-center">
            <p className="text-slate-300 font-semibold mb-1">Uploading...</p>
            <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden mx-auto mt-3">
              <div className="h-full bg-teal-500 rounded-full animate-pulse w-3/4" />
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-slate-300 font-semibold mb-1">
              {isDragging ? "Drop your PDF here" : "Drag & drop your resume"}
            </p>
            <p className="text-sm text-slate-500">or <span className="text-teal-400 font-medium">click to browse</span></p>
            <p className="text-xs text-slate-600 mt-2">PDF files only</p>
          </div>
        )}
      </div>
    </div>
  );
}
