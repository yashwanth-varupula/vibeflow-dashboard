import { useEffect, useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, Eye, Play, Sparkles, TrendingUp, Users, Video as VideoIcon } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { StatCard } from "./components/StatCard";
import { VideoCard } from "./components/VideoCard";
import { AssetCard } from "./components/AssetCard";
import { AIStudio } from "./components/AIStudio";
import { getAnalytics, getAssets, getProject, getVideos } from "./services/api";
import type { Analytics, Asset, Project, Video } from "./types";
import "./index.css";

type Section = "dashboard" | "projects" | "videos" | "assets" | "analytics" | "ai";

const fmt = (n: number) => n >= 1000 ? `${Math.round(n / 1000)}K` : String(n);

function App() {
  const [section, setSection] = useState<Section>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [assetFilter, setAssetFilter] = useState("All");
  const [videoFilter, setVideoFilter] = useState("All");
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    const [p, v, a, an] = await Promise.all([getProject(), getVideos(), getAssets(), getAnalytics()]);
    setProject(p); setVideos(v); setAssets(a); setAnalytics(an); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const filteredVideos = useMemo(() => videos.filter(v => (videoFilter === "All" || v.status === videoFilter) && v.title.toLowerCase().includes(search.toLowerCase())), [videos, videoFilter, search]);
  const filteredAssets = useMemo(() => assets.filter(a => (assetFilter === "All" || a.type === assetFilter) && a.name.toLowerCase().includes(search.toLowerCase())), [assets, assetFilter, search]);

  const navigate = (key: string) => { setSection(key as Section); setMobileOpen(false); setSearch(""); };

  const title: Record<Section, string> = { dashboard: "Dashboard", projects: "Projects", videos: "Videos", assets: "Assets", analytics: "Analytics", ai: "AI Studio" };

  if (loading || !project || !analytics) return <div className="grid min-h-screen place-items-center bg-[#f8fafc] dark:bg-[#090e19]"><div className="flex items-center gap-3 text-sm text-slate-500"><span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white"/> Loading VibeFlow...</div></div>;

  return <div className="min-h-screen bg-[#f8fafc] text-slate-950 dark:bg-[#090e19] dark:text-slate-50">
    <Sidebar active={section} onNavigate={navigate} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)}/>
    <main className="lg:pl-[252px]">
      <Header title={title[section]} onMenu={() => setMobileOpen(true)}/>
      <div className="mx-auto max-w-[1500px] p-4 md:p-8">
        {section === "dashboard" && <Dashboard project={project} videos={videos} analytics={analytics} onAI={() => navigate("ai")}/>}
        {section === "projects" && <Projects project={project} onOpen={() => navigate("dashboard")}/>}
        {section === "videos" && <VideoPage videos={filteredVideos} filter={videoFilter} setFilter={setVideoFilter} search={search} setSearch={setSearch}/>}
        {section === "assets" && <AssetPage assets={filteredAssets} filter={assetFilter} setFilter={setAssetFilter} search={search} setSearch={setSearch}/>}
        {section === "analytics" && <AnalyticsPage analytics={analytics}/>}
        {section === "ai" && <AIStudio/>}
      </div>
    </main>
  </div>;
}

function Dashboard({ project, videos, analytics, onAI }: { project: Project; videos: Video[]; analytics: Analytics; onAI: () => void }) {
  const stages = ["Idea", "Script", "Storyboard", "Production", "Review", "Published"];
  return <div className="space-y-7">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-sm text-slate-500">Good afternoon 👋</p><h2 className="mt-1 text-3xl font-semibold tracking-tight">Project command center</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Everything you need to understand and move the campaign forward.</p></div><button onClick={onAI} className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"><Sparkles size={16}/> Create with AI</button></div>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 dark:border-slate-800 dark:bg-[#101725]">
      <div className="flex flex-col justify-between gap-5 md:flex-row"><div><div className="flex items-center gap-2"><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">● {project.status}</span><span className="text-xs text-slate-400">Campaign</span></div><h3 className="mt-3 text-xl font-semibold">{project.name}</h3><p className="mt-1 text-sm text-slate-500">{project.client}</p></div><div className="flex items-center gap-3 text-sm text-slate-500"><CalendarDays size={16}/><span>Deadline <b className="ml-1 text-slate-900 dark:text-white">{project.deadline}</b></span></div></div>
      <div className="mt-7"><div className="flex items-center justify-between text-xs text-slate-500"><span>Production progress</span><b className="text-slate-900 dark:text-white">{project.progress}%</b></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-slate-950 dark:bg-white" style={{ width: `${project.progress}%` }}/></div><div className="mt-5 grid grid-cols-3 gap-3 text-[10px] font-medium text-slate-400 sm:grid-cols-6">{stages.map(s => <div key={s} className={s === project.currentStage ? "text-slate-900 dark:text-white" : ""}>{s}</div>)}</div></div>
    </section>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Videos Produced" value={String(analytics.videosProduced)} hint="+3 this month" Icon={VideoIcon}/>
      <StatCard label="Total Views" value={fmt(analytics.views)} hint="+18.2% vs last month" Icon={Eye}/>
      <StatCard label="Engagement" value={`${analytics.engagement}%`} hint="+1.4% vs last month" Icon={TrendingUp}/>
      <StatCard label="Completion Rate" value={`${analytics.completion}%`} hint="Healthy performance" Icon={CheckCircle2}/>
    </div>
    <section><div className="mb-4 flex items-center justify-between"><div><h3 className="text-lg font-semibold">Video Content</h3><p className="text-sm text-slate-500">Current production queue</p></div><button onClick={onAI} className="text-sm font-semibold text-slate-700 hover:underline dark:text-slate-300">Create next video →</button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{videos.map(v => <VideoCard key={v.id} video={v}/>)}</div></section>
  </div>;
}

function Projects({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return <div className="space-y-6"><div><h2 className="text-2xl font-semibold">Projects</h2><p className="mt-1 text-sm text-slate-500">Campaigns and production workspaces.</p></div><button onClick={onOpen} className="w-full text-left rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#101725]"><div className="flex flex-col justify-between gap-5 md:flex-row"><div><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">{project.status}</span><h3 className="mt-3 text-xl font-semibold">{project.name}</h3><p className="mt-1 text-sm text-slate-500">{project.client}</p></div><div className="text-sm text-slate-500">Deadline <b className="text-slate-900 dark:text-white">{project.deadline}</b></div></div><div className="mt-6 flex items-center gap-4"><div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-slate-950 dark:bg-white" style={{width:`${project.progress}%`}}/></div><span className="text-sm font-semibold">{project.progress}%</span></div><div className="mt-5 flex gap-6 text-xs text-slate-500"><span>{project.videos} videos</span><span>Production workspace</span></div></button></div>;
}

function VideoPage({ videos, filter, setFilter, search, setSearch }: { videos: Video[]; filter: string; setFilter: (s:string)=>void; search:string; setSearch:(s:string)=>void }) {
  const filters = ["All", "In Production", "Ready", "Review", "Draft", "Published"];
  return <div className="space-y-6"><div><h2 className="text-2xl font-semibold">Videos</h2><p className="mt-1 text-sm text-slate-500">Manage the campaign's production queue.</p></div><div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row dark:border-slate-800 dark:bg-[#101725]"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search videos..." className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"/><div className="flex gap-2 overflow-x-auto">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold ${filter===f?"bg-slate-950 text-white dark:bg-white dark:text-slate-950":"bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>{f}</button>)}</div></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{videos.map(v=><VideoCard key={v.id} video={v}/>)}</div>{videos.length===0&&<Empty text="No videos match your filters."/>}</div>;
}

function AssetPage({ assets, filter, setFilter, search, setSearch }: { assets: Asset[]; filter: string; setFilter: (s:string)=>void; search:string; setSearch:(s:string)=>void }) {
  const filters = ["All","Image","Video","Script","Voiceover","Prompt"];
  return <div className="space-y-6"><div><h2 className="text-2xl font-semibold">Asset Library</h2><p className="mt-1 text-sm text-slate-500">One place for creative inputs and production files.</p></div><div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row dark:border-slate-800 dark:bg-[#101725]"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search assets..." className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"/><div className="flex gap-2 overflow-x-auto">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold ${filter===f?"bg-slate-950 text-white dark:bg-white dark:text-slate-950":"bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>{f}</button>)}</div></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{assets.map(a=><AssetCard key={a.id} asset={a}/>)}</div>{assets.length===0&&<Empty text="No assets match your filters."/>}</div>;
}

function AnalyticsPage({ analytics }: { analytics: Analytics }) {
  return <div className="space-y-6"><div><h2 className="text-2xl font-semibold">Analytics</h2><p className="mt-1 text-sm text-slate-500">Understand how your content is performing.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><StatCard label="Produced" value={String(analytics.videosProduced)} Icon={VideoIcon}/><StatCard label="Published" value={String(analytics.videosPublished)} Icon={Play}/><StatCard label="Views" value={fmt(analytics.views)} Icon={Eye}/><StatCard label="Engagement" value={`${analytics.engagement}%`} Icon={Users}/></div><div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101725]"><div className="flex items-center justify-between"><div><h3 className="font-semibold">Views over time</h3><p className="text-xs text-slate-400">Campaign performance</p></div><span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium dark:bg-slate-800">All time</span></div><div className="mt-6 h-[320px]"><ResponsiveContainer width="100%" height="100%"><LineChart data={analytics.viewsOverTime}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false} tickFormatter={v=>`${v/1000}K`}/><Tooltip formatter={(v:number)=>[`${Math.round(v/1000)}K`, "Views"]}/><Line type="monotone" dataKey="views" stroke="currentColor" strokeWidth={3} dot={{r:4}}/></LineChart></ResponsiveContainer></div></div></div>;
}
function Empty({ text }: { text: string }) { return <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500 dark:border-slate-700">{text}</div>; }

export default App;