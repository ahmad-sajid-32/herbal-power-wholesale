import { catalog } from "@/lib/catalog";
import VideoLibrary from "@/components/VideoLibrary";

export const metadata = { title: "Video Library — Herbal Power Wholesale" };

export default async function VideosPage() {
  const [videos, config] = await Promise.all([catalog.getVideos(), catalog.getSiteConfig()]);
  return <VideoLibrary videos={videos} heroImage={config.videosHeroImage} />;
}
