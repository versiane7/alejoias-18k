"use client";

import { useRef } from "react";

import { Logo } from "@/components/brand/Logo";
import { Instagram, WhatsApp } from "@/components/ui/Icons";
import { contactLink, SITE } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Fechamento: o convite pra conversa, que é onde a venda acontece. */
export function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const split = SplitText.create(q(".cta__title")[0], {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          reduce
            ? undefined
            : gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.3,
                stagger: 0.12,
                ease: "apple",
                scrollTrigger: { trigger: q(".cta__title")[0], start: "top 85%" },
              }),
      });
      if (reduce) return () => split.revert();

      gsap.from(q(".cta__inner > *:not(.cta__title)"), {
        y: 24,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: "apple",
        scrollTrigger: { trigger: q(".cta__inner")[0], start: "top 75%" },
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section className="cta" id="contato" ref={root} aria-labelledby="cta-title">
      <div className="container cta__inner">
        <Logo height={84} className="cta__logo" />
        <h2 className="cta__title section-title" id="cta-title">
          Quer ver alguma peça de perto?
        </h2>
        <p className="lead">
          Manda uma mensagem. A gente envia foto e vídeo da peça, tira as dúvidas sobre tamanho e espessura e combina a
          entrega.
        </p>
        <div className="cta__actions">
          <a className="btn btn--gold" href={contactLink()} target="_blank" rel="noreferrer">
            <WhatsApp width={18} height={18} /> Chamar no WhatsApp
          </a>
          <a className="btn btn--line" href={SITE.instagram} target="_blank" rel="noreferrer">
            <Instagram width={18} height={18} /> {SITE.handle}
          </a>
        </div>
      </div>
    </section>
  );
}
