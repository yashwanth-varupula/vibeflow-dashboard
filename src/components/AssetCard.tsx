import { FileAudio, FileImage, FileText, Film, MoreHorizontal, WandSparkles } from "lucide-react";
import type { Asset } from "../types";
const icons = { Image: FileImage, Video: Film, Script: FileText, Voiceover: FileAudio, Prompt: WandSparkles };
export function AssetCard({ asset }: { asset: Asset }) {
  const Icon = icons[asset.type];
  return <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#101725]"><div className="flex items-start justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800"><Icon size={18}/></span><button aria-label="Asset options" className="text-slate-400"><MoreHorizontal size={18}/></button></div><h3 className="mt-4 truncate text-sm font-semibold">{asset.name}</h3><div className="mt-2 flex items-center justify-between text-xs text-slate-400"><span>{asset.type}</span><span>{asset.meta}</span></div><p className="mt-3 text-[11px] text-slate-400">Updated {asset.updated}</p></div>;
}