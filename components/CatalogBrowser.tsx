"use client";
import {useMemo,useState} from "react"; import type {Product,Category} from "@/lib/catalog/types"; import ProductCard from "./ProductCard"; import Reveal from "./Reveal";
export default function CatalogBrowser({products,categories,initialQuery=""}:{products:Product[];categories:Category[];initialQuery?:string}){
 const [q,setQ]=useState(initialQuery); const [cat,setCat]=useState("all");
 const filtered=useMemo(()=>products.filter(p=>(cat==="all"||p.category===cat)&&(p.name.toLowerCase().includes(q.toLowerCase())||p.shortBenefit.toLowerCase().includes(q.toLowerCase()))),[products,q,cat]);
 return <div>
  <div className="flex flex-wrap gap-3"><label className="flex-1"><span className="sr-only">Search products</span><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products..." className="w-full rounded-full border border-border bg-surface px-4 py-2"/></label>
  <label><span className="sr-only">Category</span><select value={cat} onChange={e=>setCat(e.target.value)} className="rounded-full border border-border bg-surface px-4 py-2"><option value="all">All Categories</option>{categories.map(c=><option key={c.slug} value={c.name}>{c.name}</option>)}</select></label></div>
  {filtered.length===0?<p role="status" className="mt-8 rounded-xl bg-surface p-6 text-center text-muted">No products found. Try a different search or category.</p>
  :<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((p,idx)=><Reveal key={p.slug} delay={(idx%3)*80} className="flex"><ProductCard product={p} index={idx}/></Reveal>)}</div>}
 </div>;
}
