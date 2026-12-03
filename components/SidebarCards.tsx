import Link from "next/link"; import home from "@/data/home.json";
function Card({title,urdu,cta,href,icon}:{title:string;urdu:string;cta:string;href:string;icon:string}){
 return <article className="rounded-xl border border-border bg-surface p-4 shadow-sm"><h3 className="flex items-center gap-2 font-bold text-primary"><span aria-hidden="true">{icon}</span>{title}</h3>
 <p lang="ur" dir="rtl" className="mt-1 text-right font-urdu text-sm leading-[2] text-muted">{urdu}</p>
 <Link href={href} className="mt-3 inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-surface">{cta} →</Link></article>;
}
export default function SidebarCards(){const s=home.sidebar; return <aside className="grid gap-4" aria-label="Quick links">
 <Card {...s.store} icon="📍"/><Card {...s.documents} icon="📄"/><Card {...s.videos} icon="▶"/></aside>}
