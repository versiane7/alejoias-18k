"use client";

import Image from "next/image";
import { useRef } from "react";

import { ArrowRight } from "@/components/ui/Icons";
import { COLLECTIONS, contactLink } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { DESKTOP_QUERY, prefersReducedMotion } from "@/lib/motion";

/**
 * Peças em galeria horizontal. No desktop a seção fixa e a rolagem vertical
 * vira percurso lateral (com parallax dentro de cada foto); no celular é um
 * carrossel nativo com snap.
 */
export function Collections() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const split = SplitText.create(q(".col__title")[0], {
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
                scrollTrigger: { trigger: el, start: "top 70%" },
              }),
      });

      if (reduce) return () => split.revert();

      gsap.from(q(".col__intro .lead"), {
        y: 24,
        autoAlpha: 0,
        duration: 1.1,
        ease: "apple",
        scrollTrigger: { trigger: el, start: "top 65%" },
      });

      const mm = gsap.matchMedia();

      mm.add(DESKTOP_QUERY, () => {
        const track = q<HTMLElement>(".col__track")[0];
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: q(".col__pin")[0],
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to(q(".col__bar i"), {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: q(".col__pin")[0], start: "top top", end: () => `+=${distance()}`, scrub: 0.8 },
        });

        q<HTMLElement>(".piece").forEach((p) => {
          gsap.fromTo(
            p.querySelector(".piece__img"),
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: p, containerAnimation: scroll, start: "left right", end: "right left", scrub: true },
            },
          );
          gsap.from(p.querySelectorAll(".piece__meta > *"), {
            y: 24,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.07,
            ease: "apple",
            scrollTrigger: { trigger: p, containerAnimation: scroll, start: "left 80%" },
          });
          gsap.fromTo(
            p.querySelector(".piece__frame"),
            { clipPath: "inset(10% 10% 10% 10%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: p, containerAnimation: scroll, start: "left 100%", end: "left 55%", scrub: true },
            },
          );
        });
      });

      mm.add("(max-width: 900px)", () => {
        gsap.from(q(".piece"), {
          x: 60,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: "apple",
          scrollTrigger: { trigger: q(".col__list")[0], start: "top 85%" },
        });
      });

      return () => {
        split.revert();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section className="col" id="colecoes" ref={root} aria-labelledby="col-title">
      <div className="col__pin">
        <div className="col__track">
          <header className="col__intro">
            <h2 className="col__title section-title" id="col-title">
              O que tem na vitrine
            </h2>
            <p className="lead">
              Correntes, pulseiras e relógios, em ouro 18K e prata 925. Viu algo que gostou? Pergunta no WhatsApp que a
              gente manda foto, vídeo e valor.
            </p>
            <span className="col__bar" aria-hidden>
              <i />
            </span>
          </header>

          <div className="col__list">
            {COLLECTIONS.map((c) => (
              <article className="piece" key={c.id}>
                <div className="piece__frame">
                  <div className="piece__img">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(max-width: 900px) 82vw, 32vw"
                      style={{ objectPosition: c.position ?? "50% 50%" }}
                    />
                  </div>
                </div>
                <div className="piece__meta">
                  <p className="piece__metal">{c.metal}</p>
                  <h3 className="piece__name">{c.name}</h3>
                  <p className="piece__text">{c.text}</p>
                  <a
                    className="piece__link"
                    href={contactLink(`Oi, Alê! Queria ver as opções de ${c.name.toLowerCase()}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Perguntar <ArrowRight width={15} height={15} />
                  </a>
                </div>
              </article>
            ))}
            <span className="col__end" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
