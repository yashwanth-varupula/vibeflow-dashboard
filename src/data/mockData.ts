import type { Analytics, Asset, Project, Video } from "../types";

export const project: Project = {
  id: "p1",
  name: "AI Education Campaign",
  client: "ABC University",
  status: "In Production",
  deadline: "25 Aug 2026",
  progress: 75,
  currentStage: "Production",
  videos: 12,
};

export const videos: Video[] = [
  {
    id: "v1",
    title: "Brand Film",
    description: "A cinematic introduction to the university's AI learning vision.",
    duration: "60 sec",
    status: "In Production",
    thumbnail: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    updated: "18 min ago",
  },
  {
    id: "v2",
    title: "Social Video 01",
    description: "Fast-paced social creative introducing AI-powered learning.",
    duration: "30 sec",
    status: "Ready",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    updated: "42 min ago",
  },
  {
    id: "v3",
    title: "Explainer Video",
    description: "Explains how institutional data becomes actionable with AI.",
    duration: "45 sec",
    status: "Review",
    thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80",
    updated: "1 hr ago",
  },
];

export const assets: Asset[] = [
  { id: "a1", name: "AI Campus Hero Image", type: "Image", meta: "4.2 MB", updated: "Today" },
  { id: "a2", name: "AI Education Intro Script", type: "Script", meta: "1.8 KB", updated: "Today" },
  { id: "a3", name: "University Brand Voiceover", type: "Voiceover", meta: "00:42", updated: "Yesterday" },
  { id: "a4", name: "Data Analytics Animation", type: "Video", meta: "00:18", updated: "Yesterday" },
  { id: "a5", name: "AI Dashboard Visual Prompt", type: "Prompt", meta: "312 chars", updated: "2 days ago" },
  { id: "a6", name: "Student Learning Scene", type: "Image", meta: "3.6 MB", updated: "2 days ago" },
];

export const analytics: Analytics = {
  videosProduced: 12,
  videosPublished: 8,
  views: 125000,
  engagement: 8.4,
  completion: 72,
  viewsOverTime: [
    { month: "Jul", views: 42000 },
    { month: "Aug", views: 68000 },
    { month: "Sep", views: 91000 },
    { month: "Oct", views: 125000 },
  ],
};