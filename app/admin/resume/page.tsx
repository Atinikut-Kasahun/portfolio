"use client";
import { useState, useRef, useEffect } from "react";
import { Upload, FileText, Check, X, ExternalLink } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function AdminResumePage() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [resumeName, setResumeName] = useState<string>("resume.pdf");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    apiFetch("/resume/status")
      .then(res => res.json())
      .then(data => {
        if (data.resumeOriginalName) {
          setResumeName(data.resumeOriginalName);
        }
      })
      .catch(console.error);
  }, []);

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
        const data = await res.json();
        if (data.name) setResumeName(data.name);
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

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-1">Content</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">Resume</h2>
        <p className="mt-1 text-slate-500 text-sm">Upload a new PDF to replace the current resume.</p>
      </div>

      {/* Current Resume */}
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-[#0d1530] border border-slate-800 rounded-xl gap-4">
        <div className="flex items-center gap-3 truncate w-full">
          <div className="shrink-0 w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <FileText size={18} className="text-purple-400" />
          </div>
          <div className="truncate">
            <p className="text-sm font-semibold text-slate-200 truncate">{resumeName}</p>
            <p className="text-xs text-slate-500">Current resume file in /public</p>
          </div>
        </div>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full sm:w-auto gap-2 text-sm text-teal-400 hover:text-teal-300 font-semibold bg-teal-500/10 hover:bg-teal-500/20 px-4 py-2.5 sm:px-3 sm:py-1.5 rounded-lg sm:rounded transition-colors"
        >
          <ExternalLink size={16} className="sm:w-[14px] sm:h-[14px]" />
          Preview Resume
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
