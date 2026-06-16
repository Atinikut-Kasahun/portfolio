"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, FolderKanban, FileText, Link2, LogOut, Briefcase, Menu, X } from "lucide-react";
import { useState } from "react";
import { apiFetch } from "@/lib/api";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Resume", href: "/admin/resume", icon: FileText },
  { label: "Footer Links", href: "/admin/footer", icon: Link2 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAuthPage = pathname === "/admin/login" || pathname === "/admin/forgot" || pathname === "/admin/reset";

  async function handleLogout() {
    await apiFetch("/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] text-slate-200" style={{ fontFamily: "'Inter', sans-serif" }}>
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0a0f1e] text-slate-200" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#0d1530] border-b border-slate-800 flex items-center justify-between px-4 z-30">
        <div className="flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-widest text-teal-400">Portfolio</p>
          <h1 className="text-sm font-bold text-slate-100">Admin Panel</h1>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-slate-800 rounded-lg text-slate-300 hover:text-white"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full w-64 flex flex-col bg-[#0d1530] border-r border-slate-800 z-50 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo (Desktop only) */}
        <div className="hidden md:block px-6 py-8 border-b border-slate-800">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-1">Portfolio</p>
          <h1 className="text-lg font-bold text-slate-100">Admin Panel</h1>
        </div>

        {/* Logo (Mobile - visible only inside sliding menu to show the X) */}
        <div className="md:hidden flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <h1 className="text-lg font-bold text-slate-100">Menu</h1>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                <Icon size={18} className={isActive ? "text-teal-400" : "text-slate-500 group-hover:text-slate-300"} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 py-6 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group"
          >
            <LogOut size={18} className="group-hover:text-red-400" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="w-full md:w-[calc(100%-16rem)] md:ml-64 flex-1 p-4 pt-24 md:p-10 min-h-screen overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
