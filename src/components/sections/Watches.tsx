"use client";

import Image from "next/image";
import { useRef } from "react";

import { ArrowRight } from "@/components/ui/Icons";
import { contactLink } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Relógios: a foto abre como uma vitrine e o mostrador se aproxima com a rolagem.
 */
export function Watches() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const split = SplitText.create(q(".watch__title")[0], {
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
                scrollTrigger: { trigger: q(".watch__title")[0], start: "top 88%" },
              }),
      });

      if (reduce) return () => split.revert();

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true },
        })
        .fromTo(q(".watch__media")[0], { clipPath: "inset(14% 9% 14% 9% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)" }, 0)
        .fromTo(q(".watch__img")[0], { scale: 1.3 }, { scale: 1.05 }, 0);

      gsap.to(q(".watch__img")[0], {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });

      gsap.from(q(".watch__copy > *:not(.watch__title)"), {
        y: 26,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: "apple",
        scrollTrigger: { trigger: q(".watch__copy")[0], start: "top 85%" },
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section className="watch" id="relogios" ref={root} aria-labelledby="watch-title">
      <div className="watch__media">
        <div className="watch__img">
          <Image
            src="/images/relogio-cronografo.webp"
            alt="Relógio cronógrafo de aço com mostrador prata sobre tecido preto"
            fill
            sizes="100vw"
            quality={85}
          />
        </div>
        <span className="watch__shade" aria-hidden />
      </div>

      <div className="container watch__inner">
        <div className="watch__copy">
          <h2 className="watch__title section-title" id="watch-title">
            Relógios pra combinar com o resto
          </h2>
          <p className="lead">
            Clássicos, dourados e esportivos. Os modelos mudam rápido, então chama no WhatsApp pra ver o que chegou e montar o conjunto com corrente ou pulseira.
          </p>
          <a
            className="btn btn--gold"
            href={contactLink("Oi, Alê! Quais relógios vocês têm agora?")}
            target="_blank"
            rel="noreferrer"
          >
            Ver modelos disponíveis <ArrowRight width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
