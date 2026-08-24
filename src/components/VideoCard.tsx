import { Clock3, MoreHorizontal } from "lucide-react";
import type { Video } from "../types";
const statusClass: Record<Video["status"], string> = {
  "In Production": "bg-amber-50 text-amber-700 ring-amber-600/10 dark:bg-amber-400/10 dark:text-amber-300",
  Ready: "bg-emerald-50 text-emerald-700 ring-emerald-600/10 dark:bg-emerald-400/10 dark:text-emerald-300",
  Review: "bg-blue-50 text-blue-700 ring-blue-600/10 dark:bg-blue-400/10 dark:text-blue-300",
  Draft: "bg-slate-100 text-slate-600 ring-slate-500/10 dark:bg-slate-800 dark:text-slate-300",
  Published: "bg-violet-50 text-violet-700 ring-violet-600/10 dark:bg-violet-400/10 dark:text-violet-300",
};
export function VideoCard({ video }: { video: Video }) {
  return <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#101725]">
    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100"><img src={video.thumbnail} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-2 py-1 text-xs font-medium text-white backdrop-blur">{video.duration}</span></div>
    <div className="p-4"><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{video.title}</h3><p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{video.description}</p></div><button aria-label="Video options" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal size={18}/></button></div><div className="mt-4 flex items-center justify-between"><span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${statusClass[video.status]}`}>{video.status}</span><span className="flex items-center gap-1 text-[11px] text-slate-400"><Clock3 size={12}/> {video.updated}</span></div></div>
  </article>;
}