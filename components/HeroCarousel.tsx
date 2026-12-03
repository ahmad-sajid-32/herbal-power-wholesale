"use client";
import {useCallback,useEffect,useRef,useState} from "react"; import Link from "next/link"; import type {HeroSlide,Product} from "@/lib/catalog/types"; import ProductVisual from "./ProductVisual";
export default function HeroCarousel({slides,products}:{slides:HeroSlide[];products:Product[]}){
 const [i,setI]=useState(0); const [paused,setPaused]=useState(false); const timer=useRef<ReturnType<typeof setInterval>|null>(null);
 const go=useCallback((n:number)=>setI((n+slides.length)%slides.length),[slides.length]);
 useEffect(()=>{ if(paused) return; timer.current=setInterval(()=>setI(v=>(v+1)%slides.length),5000); return ()=>{if(timer.current)clearInterval(timer.current)}},[paused,slides.length]);
 const s=slides[i];
 return <section aria-roledescription="carousel" aria-label="Featured offers" className="group relative overflow-hidden bg-primary-soft"
   onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={()=>setPaused(false)}>
  {/* CMS-managed slide image: mobile source on small screens, desktop image otherwise */}
  <picture className="pointer-events-none absolute inset-0">
   <source media="(max-width: 767px)" srcSet={s.imageMobile}/>
   <img src={s.imageDesktop} alt="" className="h-full w-full object-cover opacity-10 md:opacity-25"/>
  </picture>
  <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-3 md:items-center">
   <div><h1 className="text-3xl font-extrabold text-primary-dark md:text-4xl">{s.headline}</h1><p className="mt-2 font-semibold text-primary-light">{s.subHeadline}</p>
    <ul className="mt-4 flex flex-wrap gap-2">{s.badges.map(b=><li key={b} className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary">✓ {b}</li>)}</ul>
    {/* CTA: hidden at rest on hover-capable desktop, revealed on group-hover/focus-within; always visible on touch (hover:none) */}
    <div className="mt-6 transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100">
     <Link href={s.ctaHref} className="inline-block rounded-full bg-primary px-6 py-3 font-bold text-surface">{s.ctaLabel} →</Link></div>
   </div>
   <div className="grid grid-cols-2 gap-3">{s.featuredProductSlugs.map(slug=>{const p=products.find(x=>x.slug===slug); return p?<div key={slug} className="overflow-hidden rounded-xl bg-surface shadow"><ProductVisual name={p.name} image={p.image}/><p className="p-2 text-center text-sm font-bold text-primary">{p.name}</p></div>:null})}</div>
   <div className="text-center">{s.urduCallout&&<p dir="rtl" lang="ur" className="rounded-2xl bg-primary px-4 py-4 font-urdu text-xl font-bold leading-[2] text-accent">{s.urduCallout}</p>}
    <div aria-hidden="true" className="mt-4 text-6xl">👨‍⚕️</div><p className="text-sm font-semibold text-primary">Trusted by practitioners</p></div>
  </div>
  <div className="absolute inset-x-0 bottom-2 flex items-center justify-center gap-3">
   <button onClick={()=>go(i-1)} aria-label="Previous slide" className="rounded-full bg-primary px-3 py-1 text-surface">‹</button>
   {slides.map((sl,idx)=><button key={sl.id} onClick={()=>go(idx)} aria-label={`Go to slide ${idx+1}`} aria-current={idx===i} className={`h-2.5 w-2.5 rounded-full ${idx===i?"bg-accent-dark":"bg-primary"}`}/>)}
   <button onClick={()=>go(i+1)} aria-label="Next slide" className="rounded-full bg-primary px-3 py-1 text-surface">›</button>
  </div>
 </section>;
}
