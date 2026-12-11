import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Moutia Laarfaoui — Full Stack Developer", description: "Moutia Laarfaoui is a full stack developer building thoughtful digital experiences from Morocco." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
