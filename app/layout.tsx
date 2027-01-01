import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/inter";
import "@fontsource/dm-serif-display";
import "./globals.css";
import Header from "@/components/Header";
import { contact, nav } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "Anjalee Udawatte | Law Office", template: "%s | Anjalee Udawatte" },
  description: "Independent legal practice in Sri Lanka: civil, property and general legal matters.",
  robots: { index: process.env.SITE_APPROVED === "true", follow: process.env.SITE_APPROVED === "true" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="bg-charcoal text-ivory">
          <div className="wrap grid gap-8 py-14 md:grid-cols-3">
            <div><p className="font-display text-xl">Anjalee Udawatte</p><p>Independent legal practice, Sri Lanka.</p></div>
            <ul>{[...nav, ["Privacy", "/privacy"], ["Disclaimer", "/disclaimer"]].map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
            <address className="not-italic">{contact.phone}<br />{contact.email}<br />{contact.address}</address>
            <p className="text-sm text-sand md:col-span-3">© {new Date().getFullYear()} Anjalee Udawatte</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
