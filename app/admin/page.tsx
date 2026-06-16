import { readConfig } from "@/lib/data";
import ClientDashboard from "./ClientDashboard";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function AdminDashboard() {
  const config = readConfig();

  return (
    <div>
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-1">Overview</p>
        <h2 className="text-3xl font-bold text-slate-100">Dashboard</h2>
        <p className="mt-2 text-slate-500 text-sm">Manage your portfolio content from here.</p>
      </div>

      <ClientDashboard config={config} />
    </div>
  );
}