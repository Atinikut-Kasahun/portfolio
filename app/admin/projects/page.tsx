"use client";
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, X, Check, Camera, Loader2 } from "lucide-react";
import ConfirmModal from "@/components/ConfirmModal";
import { apiFetch } from "@/lib/api";

interface Project {
  id: string;
  year: string;
  title: string;
  link: string;
  description: string;
  tech: string[];
  image: string;
}

const emptyForm = (): Omit<Project, "id"> => ({
  year: new Date().getFullYear().toString(),
  title: "",
  link: "",
  description: "",
  tech: [],
  image: "",
});

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm());
  const [techInput, setTechInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [fetchingImage, setFetchingImage] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    const res = await apiFetch("/projects");
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  }

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function handleEdit(project: Project) {
    setEditingId(project.id);
    setForm({
      year: project.year,
      title: project.title,
      link: project.link,
      description: project.description,
      tech: [...project.tech],
      image: project.image,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancel() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm());
    setTechInput("");
  }

  function addTech() {
    const t = techInput.trim();
    if (t && !form.tech.includes(t)) {
      setForm((f) => ({ ...f, tech: [...f.tech, t] }));
    }
    setTechInput("");
  }

  function removeTech(tag: string) {
    setForm((f) => ({ ...f, tech: f.tech.filter((t) => t !== tag) }));
  }

  async function handleFetchImage() {
    if (!form.link) {
      showToast("Please enter a Project URL first.", "error");
      return;
    }
    setFetchingImage(true);
    try {
      const res = await apiFetch("/screenshot", {
        method: "POST",
        body: JSON.stringify({ url: form.link }),
      });
      const data = await res.json();
      if (res.ok && data.screenshotUrl) {
        setForm((f) => ({ ...f, image: data.screenshotUrl }));
        showToast("Screenshot captured successfully!");
      } else {
        showToast(data.error || "Failed to capture screenshot.", "error");
      }
    } catch {
      showToast("An error occurred while fetching screenshot.", "error");
    } finally {
      setFetchingImage(false);
    }
  }

  async function handleSave() {
    if (!form.title || !form.description) {
      showToast("Title and description are required.", "error");
      return;
    }
    setSaving(true);
    try {
      let res;
      if (editingId) {
        res = await apiFetch(`/projects/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });
      } else {
        res = await apiFetch("/projects", {
          method: "POST",
          body: JSON.stringify(form),
        });
      }
      if (res.ok) {
        showToast(editingId ? "Project updated!" : "Project added!");
        handleCancel();
        fetchProjects();
      } else {
        showToast("Failed to save project.", "error");
      }
    } catch {
      showToast("An error occurred.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setProjectToDelete(id);
    setIsDeleteModalOpen(true);
  }

  async function confirmedDelete() {
    if (!projectToDelete) return;
    const res = await apiFetch(`/projects/${projectToDelete}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Project deleted.");
      fetchProjects();
    } else {
      showToast("Failed to delete.", "error");
    }
    setProjectToDelete(null);
  }

  return (
    <div>
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmedDelete}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        confirmText="Delete Project"
        isDanger={true}
      />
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

      <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-1">Content</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">Projects</h2>
          <p className="mt-1 text-slate-500 text-sm">{projects.length} project{projects.length !== 1 ? "s" : ""} in your portfolio</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(emptyForm()); }}
          className="flex items-center justify-center w-full sm:w-auto gap-2 bg-teal-500 hover:bg-teal-400 text-slate-900 font-semibold px-4 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-teal-500/20"
        >
          <Plus size={16} />
          {showForm && !editingId ? "Cancel" : "Add Project"}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="mb-8 bg-[#0d1530] border border-slate-700 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-6">{editingId ? "Edit Project" : "New Project"}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Title *</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="My Awesome Project"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Year</label>
              <input
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                placeholder="2024"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Description *</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="What does this project do?"
                rows={3}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors resize-none"
              />
            </div>

            {/* Project URL with Fetch Image button */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Project URL</label>
              <div className="flex gap-2">
                <input
                  value={form.link}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                  placeholder="https://github.com/..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
                <button
                  onClick={handleFetchImage}
                  disabled={fetchingImage || !form.link}
                  title="Auto-generate screenshot from URL"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 disabled:opacity-40 disabled:cursor-not-allowed border border-teal-500/30 text-teal-400 text-sm font-medium transition-all whitespace-nowrap"
                >
                  {fetchingImage ? (
                    <><Loader2 size={15} className="animate-spin" /> Capturing...</>
                  ) : (
                    <><Camera size={15} /> Auto-Capture Image</>
                  )}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">Click &quot;Auto-Capture Image&quot; to automatically generate a screenshot from the project URL.</p>
            </div>

            {/* Image preview / path */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Image</label>
              {form.image ? (
                <div className="flex gap-3 items-start">
                  {/* Preview thumbnail */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.image}
                    alt="Project preview"
                    className="w-32 h-20 object-cover rounded-lg border border-slate-700 shrink-0 bg-slate-800"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                  <div className="flex-1">
                    <input
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="/my-project.png or https://..."
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                    />
                    <button
                      onClick={() => setForm((f) => ({ ...f, image: "" }))}
                      className="mt-1.5 text-xs text-slate-600 hover:text-red-400 transition-colors"
                    >
                      Clear image
                    </button>
                  </div>
                </div>
              ) : (
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/my-project.png or https://... (or use Auto-Capture above)"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Tech Stack</label>
              <div className="flex gap-2 mb-2">
                <input
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
                  placeholder="e.g. React (press Enter)"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
                <button onClick={addTech} className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium border border-slate-700 transition-colors">
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.tech.map((t) => (
                  <span key={t} className="flex items-center gap-1.5 px-3 py-1 bg-teal-500/10 border border-teal-500/20 rounded-full text-xs text-teal-400 font-medium">
                    {t}
                    <button onClick={() => removeTech(t)} className="hover:text-teal-200 transition-colors"><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-slate-800">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center justify-center w-full sm:w-auto gap-2 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-900 font-semibold px-5 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-teal-500/20"
            >
              <Check size={16} />
              {saving ? "Saving..." : editingId ? "Save Changes" : "Add Project"}
            </button>
            <button onClick={handleCancel} className="flex items-center justify-center w-full sm:w-auto gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700 transition-all">
              <X size={16} />
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Projects List */}
      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading...</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 bg-[#0d1530] border border-slate-800 rounded-2xl">
          <p className="text-slate-500 text-sm">No projects yet. Add your first one!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col sm:flex-row items-start justify-between gap-4 p-5 bg-[#0d1530] border border-slate-800 hover:border-slate-600 rounded-xl transition-colors group"
            >
              <div className="flex flex-col sm:flex-row gap-4 flex-1 min-w-0">
                {project.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full sm:w-20 h-auto sm:h-14 object-cover rounded-lg border border-slate-700 shrink-0 bg-slate-800"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs text-teal-400 font-semibold">{project.year}</span>
                    <h3 className="font-semibold text-slate-200 group-hover:text-white transition-colors truncate">{project.title}</h3>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded-md text-xs text-slate-400">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto pt-3 sm:pt-0 border-t border-slate-800 sm:border-0 mt-2 sm:mt-0">
                <button
                  onClick={() => handleEdit(project)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 p-2 rounded-lg text-slate-400 hover:text-teal-400 hover:bg-teal-500/10 bg-slate-800/50 sm:bg-transparent transition-all"
                  aria-label="Edit project"
                >
                  <Pencil size={16} />
                  <span className="sm:hidden text-xs font-medium">Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 bg-slate-800/50 sm:bg-transparent transition-all"
                  aria-label="Delete project"
                >
                  <Trash2 size={16} />
                  <span className="sm:hidden text-xs font-medium">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
