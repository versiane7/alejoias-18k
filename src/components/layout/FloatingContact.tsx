"use client";

import { useRef } from "react";

import { WhatsApp } from "@/components/ui/Icons";
import { contactLink } from "@/data/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Botão de atendimento em vidro: surge depois do hero e some no rodapé. */
export function FloatingContact() {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    gsap.set(el, { autoAlpha: 0, y: 24, scale: 0.9 });
    const show = (on: boolean) =>
      gsap.to(el, { autoAlpha: on ? 1 : 0, y: on ? 0 : 24, scale: on ? 1 : 0.9, duration: 0.6, ease: "apple", overwrite: true });

    ScrollTrigger.create({
      trigger: "#colecoes",
      start: "top 80%",
      endTrigger: "#contato",
      end: "top 80%",
      onToggle: (self) => show(self.isActive),
    });
  });

  return (
    <a className="fab glass" ref={ref} href={contactLink()} target="_blank" rel="noreferrer" aria-label="Chamar a Alê Joias no WhatsApp">
      <WhatsApp width={22} height={22} />
    </a>
  );
}
