"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";

import { lockScroll } from "@/components/effects/SmoothScroll";
import { gsap, useGSAP } from "@/lib/gsap";
import { isIntroDone, markIntroDone } from "@/lib/intro";

/**
 * Tela de abertura: a assinatura "Alê Joias" é escrita da esquerda para a
 * direita, um reflexo de luz corre por dentro das letras, o "18K" sobe entre
 * dois fios de ouro e a tela levanta como uma cortina revelando o site.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (isIntroDone()) {
        setGone(true);
        return;
      }

      window.scrollTo(0, 0);
      lockScroll(true);
      const q = gsap.utils.selector(el);

      const finish = () => {
        lockScroll(false);
        setGone(true);
      };

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
      tlRef.current = tl;

      tl.set(el, { autoAlpha: 1 })
        /* 1. a assinatura é escrita */
        .fromTo(q(".intro__write"), { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: 1.9, ease: "power2.inOut" }, 0.35)
        .fromTo(q(".intro__mark"), { y: 14, scale: 0.97 }, { y: 0, scale: 1, duration: 2.4, ease: "power2.out" }, 0.35)
        /* 2. reflexo atravessa as letras */
        .fromTo(q(".intro__glint"), { backgroundPosition: "130% 0" }, { backgroundPosition: "-30% 0", duration: 1.3, ease: "power2.inOut" }, 1.9)
        /* 3. 18K entre fios de ouro */
        .fromTo(q(".intro__rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.out" }, 2.0)
        .to(q(".intro__k span"), { y: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" }, 2.1)
        /* 4. a cortina sobe; o site começa a entrar no meio do movimento */
        .addLabel("out", 3.25)
        .call(markIntroDone, [], "out-=0.35")
        .to(el, { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, "out")
        .to(q(".intro__inner"), { y: -90, autoAlpha: 0, duration: 0.8, ease: "power2.in" }, "out+=0.1");
    },
    { scope: root },
  );

  /* tocar em qualquer lugar (ou no "Pular") acelera até o fim */
  const skip = () => {
    const tl = tlRef.current;
    if (!tl || tl.time() >= (tl.labels.out ?? 0) - 0.35) return;
    tl.timeScale(1).seek("out", false); // false = dispara o markIntroDone que ficou para trás
  };

  if (gone) return null;

  return (
    <div className="intro" ref={root} onClick={skip} aria-hidden>
      <div className="intro__inner">
        <div className="intro__mark">
          <div className="intro__write">
            <img src="/brand/logo-ale-joias.svg" alt="" className="intro__logo" draggable={false} />
          </div>
          <span className="intro__glint" />
        </div>
        <div className="intro__sub">
          <i className="intro__rule" />
          <span className="intro__k">
            <span>1</span>
            <span>8</span>
            <span>K</span>
          </span>
          <i className="intro__rule intro__rule--r" />
        </div>
      </div>
      <button className="intro__skip" onClick={skip} tabIndex={-1}>
        Pular
      </button>
      <span className="intro__edge" />
    </div>
  );
}
