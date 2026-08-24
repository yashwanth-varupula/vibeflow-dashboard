import { BarChart3, FolderKanban, LayoutDashboard, Library, Settings, Sparkles, Video, X } from "lucide-react";

type Props = { active: string; onNavigate: (key: string) => void; mobileOpen: boolean; onClose: () => void };

const items = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["projects", "Projects", FolderKanban],
  ["videos", "Videos", Video],
  ["assets", "Assets", Library],
  ["analytics", "Analytics", BarChart3],
  ["ai", "AI Studio", Sparkles],
] as const;

export function Sidebar({ active, onNavigate, mobileOpen, onClose }: Props) {
  return (
    <>
      {mobileOpen && <button className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`fixed left-0 top-0 z-50 flex h-screen w-[252px] flex-col border-r border-slate-200 bg-white p-4 transition-transform lg:translate-x-0 dark:border-slate-800 dark:bg-[#0d1220] ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-3 py-3">
          <button onClick={() => onNavigate("dashboard")} className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950"><Sparkles size={18} /></span>
            <span className="text-lg font-bold tracking-tight">VibeFlow</span>
          </button>
          <button className="lg:hidden" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="mt-8 px-3 text-[11px] font-semibold uppercase tracking-[.16em] text-slate-400">Workspace</div>
        <nav className="mt-2 space-y-1">
          {items.map(([key, label, Icon]) => (
            <button key={key} onClick={() => onNavigate(key)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active === key ? "bg-slate-950 text-white shadow-sm dark:bg-white dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <div className="mt-auto space-y-2">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"><Settings size={18} /> Settings</button>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-200 text-sm font-bold dark:bg-slate-700">YC</div>
            <div className="min-w-0"><p className="truncate text-sm font-semibold">Client Workspace</p><p className="truncate text-xs text-slate-400">abc-university.com</p></div>
          </div>
        </div>
      </aside>
    </>
  );
}