"use client";

import { Logo } from "@/components/brand/Logo";
import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { Instagram, WhatsApp } from "@/components/ui/Icons";
import { contactLink, NAV, SITE } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="ftr">
      <div className="container ftr__grid">
        <Logo height={56} />

        <nav className="ftr__nav" aria-label="Rodapé">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => (e.preventDefault(), scrollToTarget(n.href, 0))}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="ftr__social">
          <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram />
          </a>
          <a href={contactLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <WhatsApp />
          </a>
        </div>
      </div>

      <div className="container ftr__base">
        <span>
          © {year} {SITE.name}. Ouro 18K e prata 925.
        </span>
        <a href={SITE.instagram} target="_blank" rel="noreferrer">
          {SITE.handle}
        </a>
      </div>
    </footer>
  );
}
