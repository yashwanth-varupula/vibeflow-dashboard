export type VideoStatus = "Draft" | "In Production" | "Review" | "Ready" | "Published";
export type AssetType = "Image" | "Video" | "Script" | "Voiceover" | "Prompt";

export interface Project {
  id: string;
  name: string;
  client: string;
  status: string;
  deadline: string;
  progress: number;
  currentStage: string;
  videos: number;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  status: VideoStatus;
  thumbnail: string;
  updated: string;
}

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  meta: string;
  updated: string;
}

export interface Analytics {
  videosProduced: number;
  videosPublished: number;
  views: number;
  engagement: number;
  completion: number;
  viewsOverTime: { month: string; views: number }[];
}

export interface GeneratedScene {
  number: number;
  title: string;
  description: string;
  visualPrompt: string;
}

export interface GeneratedContent {
  concept: string;
  script: string;
  scenes: GeneratedScene[];
}