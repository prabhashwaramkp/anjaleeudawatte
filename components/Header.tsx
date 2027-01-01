"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-10 bg-ivory transition-shadow ${scrolled ? "shadow-sm" : ""}`}>
      <div className="wrap flex flex-wrap items-center justify-between py-4">
        <Link href="/" className="font-display text-xl">Anjalee Udawatte</Link>
        <button className="md:hidden py-2" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" aria-label="Primary" className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 py-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:py-0`}>
          {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link href="/contact" className="btn" onClick={() => setOpen(false)}>Get in Touch</Link>
        </nav>
      </div>
    </header>
  );
}
