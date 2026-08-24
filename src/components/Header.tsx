import { Bell, Menu, Search } from "lucide-react";

type Props = { title: string; onMenu: () => void };
export function Header({ title, onMenu }: Props) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-[#f8fafc]/90 px-4 backdrop-blur md:px-8 dark:border-slate-800/80 dark:bg-[#090e19]/90">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800" aria-label="Open navigation"><Menu size={20} /></button>
        <div><p className="text-xs font-medium text-slate-400">Workspace / VibeFlow</p><h1 className="text-lg font-semibold tracking-tight">{title}</h1></div>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 md:flex dark:border-slate-800 dark:bg-slate-900"><Search size={16} className="text-slate-400" /><span className="text-sm text-slate-400">Search...</span><kbd className="ml-4 rounded border px-1.5 py-0.5 text-[10px] text-slate-400">⌘ K</kbd></div>
        <button className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300" aria-label="Notifications"><Bell size={17} /></button>
      </div>
    </header>
  );
}