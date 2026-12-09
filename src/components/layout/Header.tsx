"use client";

import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { lockScroll, scrollToTarget } from "@/components/effects/SmoothScroll";
import { ArrowRight, Close, Instagram, Menu, WhatsApp } from "@/components/ui/Icons";
import { contactLink, NAV, SITE } from "@/data/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";
import { prefersReducedMotion } from "@/lib/motion";

export function Header() {
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      /* vidro só depois que o hero começa a sair; esconde ao descer, volta ao subir */
      const bar = el.querySelector<HTMLElement>(".hdr__bar");
      let hidden = false;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          el.classList.toggle("is-glass", y > 40);
          const shouldHide = self.direction === 1 && y > window.innerHeight * 0.9;
          if (shouldHide !== hidden && !document.documentElement.classList.contains("is-locked")) {
            hidden = shouldHide;
            gsap.to(bar, { yPercent: hidden ? -130 : 0, duration: 0.6, ease: "apple", overwrite: true });
          }
        },
      });

      let offIntro = () => {};
      if (!prefersReducedMotion()) {
        const enter = gsap.from(".hdr__bar > *", { y: -18, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "apple", paused: true });
        offIntro = onIntroDone(() => void gsap.delayedCall(0.45, () => void enter.play()));
      }

      /* menu mobile */
      const m = menu.current;
      if (!m) return () => offIntro();
      gsap.set(m, { autoAlpha: 0 });
      menuTl.current = gsap
        .timeline({ paused: true, defaults: { ease: "apple" } })
        .to(m, { autoAlpha: 1, duration: 0.35, ease: "power1.out" })
        .fromTo(m.querySelector(".menu__bg"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8 }, 0)
        .fromTo(m.querySelectorAll(".menu__link > span"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06 }, 0.2)
        .fromTo(m.querySelectorAll(".menu__foot > *"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06 }, 0.45);

      return () => offIntro();
    },
    { scope: root },
  );

  const firstRun = useRef(true);
  useEffect(() => {
    // no primeiro render não mexe no bloqueio (a tela de abertura pode estar segurando a rolagem)
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    lockScroll(open);
    const tl = menuTl.current;
    if (!tl) return;
    if (open) tl.timeScale(1).play();
    else tl.timeScale(1.6).reverse();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // espera o menu recolher para a rolagem não brigar com o bloqueio
    window.setTimeout(() => scrollToTarget(href, 0), open ? 380 : 0);
  };

  return (
    <header className="hdr" ref={root}>
      <div className="hdr__bar">
        <a href="#inicio" className="hdr__logo" onClick={go("#inicio")} aria-label="Alê Joias, início">
          <Logo height={54} className="hdr__brand" />
        </a>

        <nav className="hdr__nav" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={go(n.href)} className="hdr__link">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hdr__actions">
          <a className="hdr__ig" href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram @alejoias18k">
            <Instagram />
          </a>
          <a className="btn btn--ghost btn--sm hdr__cta" href={contactLink()} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <button
            className="hdr__burger"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div className="menu" id="menu" ref={menu} aria-hidden={!open} inert={!open}>
        <div className="menu__bg" />
        <nav className="menu__nav" aria-label="Menu">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={go(n.href)} className="menu__link">
              <span>
                {n.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="btn btn--gold" href={contactLink()} target="_blank" rel="noreferrer">
            <WhatsApp width={18} height={18} /> Chamar no WhatsApp
          </a>
          <a className="menu__ig" href={SITE.instagram} target="_blank" rel="noreferrer">
            <Instagram width={18} height={18} /> {SITE.handle} <ArrowRight width={16} height={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
