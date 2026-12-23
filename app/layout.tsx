import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Pathri Kanth P | AI & ML Developer",description:"Portfolio of Pathri Kanth P, a Computer Science and Engineering student exploring AI, Machine Learning and software development.",keywords:["Pathri Kanth","AI & ML Developer","Python","Java","Portfolio"]};
export const viewport: Viewport = {themeColor:"#090914",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
