"use client";

import Image from "next/image";
import { useRef } from "react";

import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { ArrowRight } from "@/components/ui/Icons";
import { contactLink } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";
import { prefersReducedMotion } from "@/lib/motion";

/** Ficha da casa: dados objetivos, sem enfeite. */
const FACTS = [
  { k: "Ouro 18K", v: "Liga 750: 75% de ouro puro. É o ouro das joalherias, firme e com cor quente." },
  { k: "Prata 925", v: "92,5% de prata pura, com o carimbo 925 gravado na peça." },
  { k: "Garantia", v: "As peças saem com garantia da loja." },
  { k: "Personalizadas", v: "Não achou o modelo que queria? Fale com a gente." },
];

/** Retângulo de `el` relativo ao container `box` (em px do documento). */
function rectIn(el: Element, box: Element) {
  const a = el.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  return { top: a.top - b.top, left: a.left - b.left, width: a.width, height: a.height };
}

/**
 * Hero + "A casa" num só palco. A fotografia nasce como o hero e, conforme a
 * rolagem, viaja e se encaixa no quadro da seção de baixo.
 *
 * `.jr__frame` é absoluto dentro de `.jr`. Dois marcadores invisíveis
 * (`.hero__slot` e `.house__slot`) definem onde a foto começa e onde termina;
 * o ScrollTrigger interpola top/left/width/height entre eles. Tudo é medido no
 * `refresh`, então funciona em qualquer tela e rotação.
 */
export function HeroJourney() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const frame = q<HTMLElement>(".jr__frame")[0];
      const media = q<HTMLElement>(".jr__media")[0];
      const veil = q<HTMLElement>(".jr__veil")[0];
      const from = q<HTMLElement>(".hero__slot")[0];
      const to = q<HTMLElement>(".house__slot")[0];

      /* 1. viagem da foto, presa à rolagem */
      gsap.fromTo(
        frame,
        {
          top: () => rectIn(from, el).top,
          left: () => rectIn(from, el).left,
          width: () => rectIn(from, el).width,
          height: () => rectIn(from, el).height,
          borderRadius: 0,
        },
        {
          top: () => rectIn(to, el).top,
          left: () => rectIn(to, el).left,
          width: () => rectIn(to, el).width,
          height: () => rectIn(to, el).height,
          borderRadius: () => parseFloat(getComputedStyle(to).borderTopLeftRadius) || 0,
          ease: "none",
          immediateRender: true,
          scrollTrigger: {
            trigger: el,
            start: "top top",
            endTrigger: to,
            end: "center center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", endTrigger: to, end: "center center", scrub: true },
        })
        .fromTo(media, { scale: 1.08 }, { scale: 1 }, 0)
        .fromTo(veil, { opacity: 1 }, { opacity: 0 }, 0);

      /* 2. o texto do hero recua enquanto a foto desce */
      gsap.to(q(".hero__copy"), {
        y: -80,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: q(".hero")[0], start: "top top", end: "55% top", scrub: 0.4 },
      });

      /* 3. entrada da seção "A casa" */
      const houseSplit = SplitText.create(q(".house__title")[0], {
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
                scrollTrigger: { trigger: q(".house__title")[0], start: "top 85%" },
              }),
      });

      if (!reduce) {
        gsap.from(q(".house__text"), {
          y: 24,
          autoAlpha: 0,
          duration: 1.1,
          ease: "apple",
          scrollTrigger: { trigger: q(".house__text")[0], start: "top 88%" },
        });
        gsap.from(q(".fact"), {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          ease: "apple",
          scrollTrigger: { trigger: q(".house__facts")[0], start: "top 88%" },
        });
      }

      /* 4. abertura do hero */
      const heroSplit = SplitText.create(q(".hero__title")[0], { type: "words,chars", mask: "words" });

      if (reduce) {
        return () => {
          houseSplit.revert();
          heroSplit.revert();
        };
      }

      const intro = gsap
        .timeline({ defaults: { ease: "apple" }, paused: true })
        .fromTo(frame, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.out" }, 0)
        .fromTo(q(".jr__img"), { scale: 1.2, filter: "brightness(.4)" }, { scale: 1, filter: "brightness(1)", duration: 2.4 }, 0.2)
        .from(heroSplit.chars, { yPercent: 115, duration: 1.3, stagger: 0.025 }, 0.45)
        .from(q(".hero__lead, .hero__ctas"), { autoAlpha: 0, y: 22, duration: 1.1, stagger: 0.12 }, 0.9)
        .set(frame, { clearProps: "clipPath" });

      // só começa quando a tela de abertura levantar
      const off = onIntroDone(() => intro.play());

      return () => {
        off();
        houseSplit.revert();
        heroSplit.revert();
      };
    },
    { scope: root },
  );

  return (
    <div className="jr" ref={root}>
      <section className="hero" id="inicio" aria-label="Alê Joias">
        <span className="hero__slot" aria-hidden />

        <div className="hero__copy container">
          <h1 className="hero__title">
            <span className="hero__line">Ouro 18K</span>
            <span className="hero__line hero__line--gold">e Prata 925</span>
          </h1>
          <p className="hero__lead">
            Correntes, pulseiras e relógios. Peças selecionadas e personalizadas, com preço acessível e garantia.
          </p>
          <div className="hero__ctas">
            <button className="btn btn--line" onClick={() => scrollToTarget("#colecoes", 0)}>
              Ver as peças <ArrowRight width={16} height={16} />
            </button>
            <a className="link-gold" href={contactLink()} target="_blank" rel="noreferrer">
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="house" id="atelier" aria-labelledby="house-title">
        <div className="container house__grid">
          <div className="house__slot" aria-hidden />

          <div className="house__body">
            <h2 className="house__title section-title" id="house-title">
              Joia boa a gente reconhece na mão.
            </h2>
            <p className="house__text lead">
              O peso, o acabamento, o fecho que não abre sozinho. A Alê Joias trabalha só com ouro 18K e prata 925, metal de
              verdade, pra usar todo dia e durar.
            </p>

            <dl className="house__facts">
              {FACTS.map((f) => (
                <div className="fact" key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="jr__frame" aria-hidden>
        <div className="jr__media">
          <Image
            className="jr__img"
            src="/images/hero-joia.webp"
            alt=""
            fill
            preload
            quality={90}
            sizes="(max-width: 900px) 100vw, 66vw"
          />
        </div>
        <span className="jr__veil" />
      </div>
    </div>
  );
}
