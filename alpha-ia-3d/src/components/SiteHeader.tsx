"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/config/site";
import { Logo } from "./Logo";
import { IconMessage, DiscordLogo } from "./Icons";
import { site } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-9 z-50 pt-3">
      <div className={`container-site`}>
      <div
        className={`flex h-[60px] items-center justify-between rounded-2xl border pl-4 pr-2 transition-all duration-500 ${
          scrolled || open
            ? "glass-liquid border-transparent"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" aria-label="ALPHA IA — accueil"><Logo /></Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                      active ? "text-white" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] ring-1 ring-inset ring-white/10" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {site.contact.discordInvite && (
            <a href={site.contact.discordInvite} target="_blank" rel="noopener noreferrer" aria-label="Rejoindre le serveur Discord" title="Serveur Discord"
              className="btn btn-sm h-10 w-10 !px-0 text-[#c5caff] ring-1 ring-inset ring-[#5865F2]/40 bg-[#5865F2]/15 hover:bg-[#5865F2] hover:text-white">
              <DiscordLogo className="h-[18px] w-[18px]" />
            </a>
          )}
          {site.trial.url && <a href={site.trial.url} className="btn-line btn-sm hidden xl:inline-flex">Essai gratuit</a>}
          <Link href="/contact" className="btn-gold btn-sm hidden sm:inline-flex"><IconMessage className="h-4 w-4" />Nous contacter</Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative h-11 w-11 rounded-xl border border-white/10 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            <span className={`absolute left-3 right-3 h-px bg-champagne transition-all ${open ? "top-1/2 rotate-45" : "top-[17px]"}`} />
            <span className={`absolute left-3 right-3 h-px bg-champagne transition-all ${open ? "top-1/2 -rotate-45" : "top-[25px]"}`} />
          </button>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="container-site mt-2 lg:hidden"
          >
            <ul className="flex max-h-[calc(100dvh-130px)] flex-col gap-1 overflow-y-auto rounded-2xl border border-white/[0.09] bg-[rgba(12,12,14,0.96)] p-3 backdrop-blur-xl">
              {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-xl px-4 py-3.5 font-display text-2xl font-semibold tracking-tight text-white hover:bg-white/[0.06]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
