import { Check, Clipboard, Loader2, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import { generateVideoContent } from "../services/aiService";
import type { GeneratedContent } from "../types";

export function AIStudio() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!prompt.trim()) { setError("Describe the video you want to create."); return; }
    setError(""); setLoading(true); setResult(null);
    try { setResult(await generateVideoContent(prompt)); } catch { setError("Generation failed. Please try again."); }
    finally { setLoading(false); }
  };

  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(key); setTimeout(() => setCopied(null), 1200);
  };

  return <div className="space-y-6">
    <div><div className="flex items-center gap-2 text-sm font-semibold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950"><Sparkles size={15}/></span> AI Video Studio</div><h2 className="mt-3 text-2xl font-semibold tracking-tight">Turn an idea into a production-ready video concept.</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Generate a concept, script, storyboard and visual direction from one brief.</p></div>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101725]">
      <label className="text-sm font-semibold">What video do you want to create?</label>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={5} placeholder="Create a 30-second promotional video for an AI-powered education platform." className="mt-3 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-slate-500"/>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      <div className="mt-4 flex justify-end"><button onClick={generate} disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950">{loading ? <><Loader2 className="animate-spin" size={16}/> Generating...</> : <><Wand2 size={16}/> Generate Content</>}</button></div>
    </div>
    {result && <div className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101725]"><div className="flex items-center justify-between"><h3 className="font-semibold">Video Concept</h3><button onClick={() => copy(result.concept, "concept")} className="text-slate-400">{copied === "concept" ? <Check size={16}/> : <Clipboard size={16}/>}</button></div><p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{result.concept}</p><div className="mt-7 flex items-center justify-between"><h3 className="font-semibold">Short Script</h3><button onClick={() => copy(result.script, "script")} className="text-slate-400">{copied === "script" ? <Check size={16}/> : <Clipboard size={16}/>}</button></div><p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600 dark:text-slate-300">{result.script}</p></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101725]"><h3 className="font-semibold">Storyboard</h3><div className="mt-5 space-y-4">{result.scenes.map(scene => <div key={scene.number} className="relative flex gap-4"><div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-950 text-xs font-bold text-white dark:bg-white dark:text-slate-950">{String(scene.number).padStart(2, "0")}</div><div className="min-w-0 flex-1"><h4 className="text-sm font-semibold">{scene.title}</h4><p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">{scene.description}</p><details className="mt-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-900"><summary className="cursor-pointer text-xs font-semibold">Visual prompt</summary><p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{scene.visualPrompt}</p></details></div></div>)}</div></section>
    </div>}
  </div>;
}