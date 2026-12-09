"use client";

import Image from "next/image";
import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

interface Metal {
  key: "gold" | "silver";
  mark: number;
  name: string;
  accent: string;
  pure: number;
  pureLabel: string;
  text: string;
  image: string;
  alt: string;
}

const METALS: Metal[] = [
  {
    key: "gold",
    mark: 750,
    name: "Ouro",
    accent: "18K",
    pure: 75,
    pureLabel: "75% ouro, 25% liga",
    text: "Ouro puro é mole demais pra virar joia. No 18K, 75% é ouro e o resto é liga de prata e cobre. É isso que deixa a peça firme, com a cor quente e o brilho que não some.",
    image: "/images/ouro-barras.webp",
    alt: "Barras de ouro empilhadas sobre fundo escuro",
  },
  {
    key: "silver",
    mark: 925,
    name: "Prata",
    accent: "925",
    pure: 92.5,
    pureLabel: "92,5% prata, 7,5% liga",
    text: "A prata de lei tem 92,5% de prata pura e um pouco de cobre pra ficar resistente. Procure o carimbo 925 na peça: é ele que confirma o teor.",
    image: "/images/prata-corrente.webp",
    alt: "Corrente de prata sobre fundo preto",
  },
];

/**
 * Ouro e prata, explicados. A seção fixa na tela e a
 * rolagem "derrete" o ouro para revelar a prata por baixo, enquanto os
 * números de teor (750 / 925) contam até o valor real.
 */
export function Materials() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const counters = q<HTMLElement>(".metal__mark b");
      const bars = q<HTMLElement>(".metal__bar i");

      if (reduce) {
        counters.forEach((c, i) => (c.textContent = String(METALS[i].mark)));
        bars.forEach((b, i) => gsap.set(b, { scaleX: METALS[i].pure / 100 }));
        return;
      }

      counters.forEach((c) => (c.textContent = "0"));

      const count = (i: number) => {
        const o = { v: 0 };
        return gsap.to(o, {
          v: METALS[i].mark,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => (counters[i].textContent = String(Math.round(o.v))),
        });
      };

      /* entrada do ouro */
      const gold = q(".metal--gold")[0];
      gsap
        .timeline({ defaults: { ease: "apple" }, scrollTrigger: { trigger: el, start: "top 60%" } })
        .from(gold.querySelectorAll(".metal__copy > *"), { y: 30, autoAlpha: 0, filter: "blur(6px)", duration: 1.1, stagger: 0.08 }, 0)
        .add(count(0), 0.1)
        .fromTo(bars[0], { scaleX: 0 }, { scaleX: METALS[0].pure / 100, duration: 1.6 }, 0.3);

      /* troca ouro → prata, presa à rolagem */
      let silverCounted = false;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (!silverCounted && self.progress > 0.55) {
              silverCounted = true;
              count(1);
              gsap.fromTo(bars[1], { scaleX: 0 }, { scaleX: METALS[1].pure / 100, duration: 1.6, ease: "apple" });
            }
          },
        },
      });

      tl.fromTo(q(".metal--silver")[0], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0.15)
        .fromTo(q(".metal--silver .metal__img")[0], { scale: 1.25, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 1 }, 0.15)
        .to(q(".metal--gold .metal__img")[0], { scale: 1.12, yPercent: -6, filter: "brightness(.5)", duration: 1 }, 0.15)
        .fromTo(
          q(".metal--silver .metal__copy > *"),
          { y: 50, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.04, duration: 0.5 },
          0.55,
        )
        .to({}, { duration: 0.2 });
    },
    { scope: root },
  );

  return (
    <section className="mat" id="materiais" ref={root} aria-label="Ouro 18K e Prata 925">
      {METALS.map((m) => (
        <div className={`metal metal--${m.key}`} key={m.key}>
          <div className="metal__visual">
            <div className="metal__img">
              <Image src={m.image} alt={m.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
          <div className="metal__copy">
            <p className="metal__mark" aria-label={`Teor ${m.mark}`}>
              <b>{m.mark}</b>
              <small>milésimos</small>
            </p>
            <h2 className="metal__name">
              {m.name} {m.accent}
            </h2>
            <p className="metal__text">{m.text}</p>
            <div className="metal__purity">
              <span className="metal__bar">
                <i style={{ transform: `scaleX(${m.pure / 100})` }} />
              </span>
              <span className="metal__label">{m.pureLabel}</span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
