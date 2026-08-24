import type { LucideIcon } from "lucide-react";
type Props = { label: string; value: string; hint?: string; Icon: LucideIcon };
export function StatCard({ label, value, hint, Icon }: Props) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101725]">
    <div className="flex items-start justify-between"><div><p className="text-sm text-slate-500 dark:text-slate-400">{label}</p><p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>{hint && <p className="mt-2 text-xs text-slate-400">{hint}</p>}</div><span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800"><Icon size={18}/></span></div>
  </div>;
}