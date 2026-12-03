import { catalog } from "@/lib/catalog";
import VideoLibrary from "@/components/VideoLibrary";

export const metadata = { title: "Video Library — Herbal Power Wholesale" };

export default async function VideosPage() {
  const videos = await catalog.getVideos();
  return <VideoLibrary videos={videos} />;
}
