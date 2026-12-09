"use client";

import Image from "next/image";
import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** As três frases da bio do Instagram, em tamanho de manchete. */
const LINES = ["Peças selecionadas e personalizadas.", "Preço acessível.", "Garantia em tudo."];

export function Pledge() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      gsap.fromTo(
        q(".prm__bg")[0],
        { yPercent: -10 },
        { yPercent: 10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );

      /* cada frase acende conforme a rolagem passa por ela */
      q<HTMLElement>(".prm__line").forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0.18 },
          { opacity: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 85%", end: "top 55%", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section className="prm" ref={root} aria-label="Sobre a Alê Joias">
      <div className="prm__bg" aria-hidden>
        <Image src="/images/atelier.webp" alt="" fill sizes="100vw" />
      </div>
      <span className="prm__shade" aria-hidden />

      <div className="container prm__inner">
        {LINES.map((l, i) => (
          <p className={`prm__line${i === LINES.length - 1 ? " prm__line--gold" : ""}`} key={l}>
            {l}
          </p>
        ))}
      </div>
    </section>
  );
}
