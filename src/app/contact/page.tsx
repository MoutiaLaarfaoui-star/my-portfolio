import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Mail, Phone } from "lucide-react";
import MessageForm from "./message-form";

export const metadata: Metadata = {
  title: "Contact Moutia Laarfaoui",
  description: "Get in touch with Moutia Laarfaoui about a project or collaboration.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-paper">
      <header className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between border-b border-white/10 px-6 md:px-12 xl:px-20">
        <Link href="/" className="flex items-center gap-3 text-sm font-bold tracking-tight">
          <span className="grid size-8 place-items-center rounded-full bg-electric text-ink">M.</span>
          MOUTIA LAARFAOUI
        </Link>
        <Link href="/" className="flex items-center gap-2 text-xs text-white/60 transition hover:text-electric">
          <ArrowLeft size={14} /> BACK HOME
        </Link>
      </header>

      <section className="mx-auto grid max-w-[1240px] gap-14 px-6 py-16 md:grid-cols-[.9fr_1.1fr] md:px-12 md:py-24 xl:px-20">
        <div className="pt-2">
          <p className="mb-7 flex items-center gap-3 font-mono text-[10px] tracking-[.2em] text-electric">
            <span className="h-px w-8 bg-electric" /> LET’S TALK
          </p>
          <h1 className="text-6xl font-semibold leading-[.9] tracking-[-.08em] md:text-8xl">
            Have a good<br />
            <span className="text-electric">idea?</span>
          </h1>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/55">
            Tell me what you’re working on, what you need, or what you’re curious about. I’ll get back to you by email.
          </p>
          <a href="mailto:moutialaarfaoui@gmail.com" className="mt-9 inline-flex items-center gap-3 border-b border-white/15 pb-3 text-sm transition hover:border-electric hover:text-electric">
            <Mail size={16} /> moutialaarfaoui@gmail.com <ArrowUpRight size={14} />
          </a>
          <a href="tel:+212621924818" className="mt-5 flex w-fit items-center gap-3 text-sm text-white/75 transition hover:text-electric">
            <Phone size={15} /> +212 621 924818
          </a>
          <div className="mt-6 flex flex-wrap gap-5 text-xs text-white/55">
            <a href="https://www.linkedin.com/in/moutia-laarfaoui-085b792a2/" target="_blank" rel="noopener noreferrer" className="transition hover:text-electric">LinkedIn ↗</a>
            <a href="https://github.com/MoutiaLaarfaoui-star" target="_blank" rel="noopener noreferrer" className="transition hover:text-electric">GitHub ↗</a>
            <a href="https://wa.me/212621924818" target="_blank" rel="noopener noreferrer" className="transition hover:text-electric">WhatsApp ↗</a>
          </div>
          <div className="mt-10 hidden h-px w-full bg-gradient-to-r from-electric/50 to-transparent md:block" />
          <p className="mt-5 hidden font-mono text-[9px] tracking-[.16em] text-white/30 md:block">FULL STACK DEVELOPER · MOROCCO</p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -right-10 -top-10 size-56 rounded-full bg-blue-500/10 blur-[90px]" />
          <div className="relative border border-white/10 bg-[#0b1019]/90 p-6 sm:p-9">
            <p className="mb-8 font-mono text-[10px] tracking-[.16em] text-white/40">SEND A MESSAGE <span className="ml-2 text-electric">/ 01</span></p>
            <MessageForm />
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1440px] flex-col gap-4 border-t border-white/10 px-6 py-6 font-mono text-[9px] tracking-wider text-white/35 sm:flex-row sm:items-center sm:justify-between md:px-12 xl:px-20">
        <span>© 2026 MOUTIA LAARFAOUI</span>
        <Link href="/" className="transition hover:text-electric">BACK TO PORTFOLIO ↗</Link>
      </footer>
    </main>
  );
}
