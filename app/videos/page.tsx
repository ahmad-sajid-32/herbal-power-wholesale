import {catalog} from "@/lib/catalog";
export const metadata={title:"Video Library — Herbal Power Wholesale"};
export default async function Page(){const vids=await catalog.getVideos(); return <div className="mx-auto max-w-5xl px-4 py-8"><h1 className="text-3xl font-extrabold text-primary-dark">Video Library</h1><p className="mt-3 text-muted">Videos will embed once the client provides links.</p><ul className="mt-4 space-y-2">{vids.map(v=><li key={v.slug} className="rounded-xl border border-border bg-surface p-4 font-semibold">{v.title}</li>)}</ul></div>}
