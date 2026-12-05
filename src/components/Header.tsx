"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import { Close, ContactAdd, Menu } from "./Icons";
import { nav, site } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="hdr">
      <div className="wrap">
        <Brand />
        {/* Always visible: saves the business contact card (phone, email, website, short description) to any device */}
        <a href="/contact.vcf" className="save-contact" aria-label="Save our contact details to your phone or computer" title="Save Contact">
          <ContactAdd /><span>Save Contact</span>
        </a>
        <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
          {open ? <Close /> : <Menu />}
        </button>
        <nav id="site-nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <a href={site.portalUrl} className="nav-login">Client Login</a>
          <Link href="/book" className="btn primary">Free Consultation</Link>
        </nav>
      </div>
    </header>
  );
}
