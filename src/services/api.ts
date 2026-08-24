import { analytics, assets, project, videos } from "../data/mockData";

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProject() {
  await delay();
  return project;
}

export async function getVideos() {
  await delay();
  return videos;
}

export async function getAssets() {
  await delay();
  return assets;
}

export async function getAnalytics() {
  await delay();
  return analytics;
}