"use client";

import Image from "next/image";
import { useRef } from "react";

import { contactLink } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const SPECS = [
  ["Metal", "Ouro 18K (750)"],
  ["Garantia", "Da loja"],
  ["Valor", "Sob consulta"],
];

/** Peça em destaque: uma joia, uma moldura em fio de ouro e a ficha técnica. */
export function Feature() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const split = SplitText.create(q(".feat__title")[0], {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          reduce
            ? undefined
            : gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.2,
                stagger: 0.1,
                ease: "apple",
                scrollTrigger: { trigger: q(".feat__title")[0], start: "top 85%" },
              }),
      });

      if (reduce) return () => split.revert();

      gsap
        .timeline({ defaults: { ease: "apple" }, scrollTrigger: { trigger: q(".feat__box")[0], start: "top 75%" } })
        .from(q(".feat__rule--h"), { scaleX: 0, duration: 1.4 }, 0)
        .from(q(".feat__rule--v"), { scaleY: 0, duration: 1.4 }, 0)
        .from(q(".feat__jewel"), { y: 50, autoAlpha: 0, duration: 1.6 }, 0.2)
        .from(q(".feat__copy > *:not(.feat__title)"), { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.4);

      gsap.fromTo(
        q(".feat__jewel")[0],
        { yPercent: 5 },
        { yPercent: -5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section className="feat" ref={root} aria-labelledby="feat-title">
      <div className="container">
        <div className="feat__box">
          <span className="feat__rule feat__rule--h feat__rule--top" aria-hidden />
          <span className="feat__rule feat__rule--h feat__rule--bottom" aria-hidden />
          <span className="feat__rule feat__rule--v feat__rule--left" aria-hidden />
          <span className="feat__rule feat__rule--v feat__rule--right" aria-hidden />

          <div className="feat__stage">
            <div className="feat__jewel">
              <Image
                src="/images/solitario.webp"
                alt="Anel solitário em ouro amarelo com pedra central, sobre fundo preto"
                fill
                sizes="(max-width: 900px) 80vw, 40vw"
                quality={90}
              />
            </div>
          </div>

          <div className="feat__copy">
            <p className="feat__kicker">Em destaque</p>
            <h2 className="feat__title" id="feat-title">
              Solitário em ouro 18K
            </h2>
            <p className="feat__text">
              Aro fino, garras altas e a pedra bem posicionada pra pegar luz. Pedido de namoro, noivado ou presente pra você
              mesma.
            </p>
            <dl className="feat__specs">
              {SPECS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a
              className="btn btn--gold"
              href={contactLink("Oi, Alê! Queria saber o valor do solitário em ouro 18K.")}
              target="_blank"
              rel="noreferrer"
            >
              Consultar valor
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
