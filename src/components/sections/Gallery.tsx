"use client";

import Image from "next/image";
import { useRef } from "react";

import { ArrowRight } from "@/components/ui/Icons";
import { GALLERY, SITE } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { DESKTOP_QUERY, prefersReducedMotion } from "@/lib/motion";

/** Colunas que deslizam em velocidades diferentes. */
const COLS = [
  [GALLERY[0], GALLERY[6], GALLERY[3]],
  [GALLERY[2], GALLERY[1]],
  [GALLERY[4], GALLERY[5]],
];
const SPEED = [-8, 10, -14];

export function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const split = SplitText.create(q(".gal__title")[0], {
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
                scrollTrigger: { trigger: q(".gal__title")[0], start: "top 85%" },
              }),
      });
      if (reduce) return () => split.revert();

      q<HTMLElement>(".gal__shot").forEach((s) => {
        gsap.fromTo(
          s,
          { clipPath: "inset(18% 0% 0% 0%)", autoAlpha: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: 1.3,
            ease: "apple",
            scrollTrigger: { trigger: s, start: "top 92%" },
          },
        );
      });

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_QUERY, () => {
        q<HTMLElement>(".gal__col").forEach((c, i) => {
          gsap.fromTo(
            c,
            { yPercent: -SPEED[i] / 2 },
            {
              yPercent: SPEED[i] / 2,
              ease: "none",
              scrollTrigger: { trigger: q(".gal__grid")[0], start: "top bottom", end: "bottom top", scrub: true },
            },
          );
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
    <section className="gal" ref={root} aria-labelledby="gal-title">
      <div className="container gal__head">
        <div>
          <h2 className="gal__title section-title" id="gal-title">
            Pra usar todo dia
          </h2>
        </div>
        <a className="btn btn--line" href={SITE.instagram} target="_blank" rel="noreferrer">
          Mais no Instagram <ArrowRight width={16} height={16} />
        </a>
      </div>

      <div className="container">
        <div className="gal__grid">
          {COLS.map((col, i) => (
            <div className="gal__col" key={i}>
              {col.map((g) => (
                <a
                  className="gal__shot"
                  key={g.src}
                  href={SITE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  style={{ aspectRatio: `${g.w} / ${g.h}` }}
                >
                  <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 50vw, 30vw" />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
