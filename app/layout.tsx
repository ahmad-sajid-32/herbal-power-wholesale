import type {Metadata} from "next"; import {Geist,Geist_Mono} from "next/font/google"; import localFont from "next/font/local"; import "./globals.css"; import Header from "@/components/Header"; import Footer from "@/components/Footer"; import { CartProvider } from "@/lib/cart"; import site from "@/data/site.json";
const geistSans=Geist({variable:"--font-geist-sans",subsets:["latin"]}); const geistMono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
const notoNastaliqUrdu=localFont({src:"./fonts/NotoNastaliqUrdu-Variable.woff2",variable:"--font-noto-urdu",display:"swap"});
export const metadata:Metadata={title:`${site.brand} — ${site.tagline}`,description:"Premium herbal products at wholesale benefits for practitioners and stores.",icons:{icon:[{url:"/images/logo/logo-icon.png",type:"image/png"},{url:"/favicon.ico",sizes:"any"}],shortcut:"/favicon.ico",apple:"/images/logo/logo-icon.png"}};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${notoNastaliqUrdu.variable} h-full antialiased`}><body className="flex min-h-full flex-col bg-background text-foreground"><CartProvider><Header/><main className="flex-1">{children}</main><Footer/></CartProvider></body></html>;
}
