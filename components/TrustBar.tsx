import home from "@/data/home.json"; const icons:Record<string,string>={shield:"🛡",truck:"🚚",headset:"🎧",card:"💳"};
export default function TrustBar(){return <section aria-label="Why trust us" className="rounded-xl bg-primary-soft"><ul className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
 {home.trustBar.map(t=><li key={t.title} className="flex items-center gap-2 font-semibold text-primary-dark"><span aria-hidden="true" className="text-xl">{icons[t.icon]??"✓"}</span>{t.title}</li>)}</ul></section>}
