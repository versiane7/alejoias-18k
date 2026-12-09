import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { Intro } from "@/components/layout/Intro";
import { INTRO_BOOT_SCRIPT } from "@/lib/intro";

import "./globals.css";

/* Títulos — serifa de alto contraste em caixa-alta espaçada, a mesma voz
   tipográfica da referência ("TIMELESS ELEGANCE"). */
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

/* Texto corrido e rótulos — Inter: o equivalente aberto do SF da Apple. */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Alê Joias | Ouro 18K, Prata 925 e Relógios",
  description:
    "Correntes, pulseiras e relógios em ouro 18K e prata 925. Peças selecionadas e personalizadas, preço acessível e garantia.",
  openGraph: {
    title: "Alê Joias | Ouro 18K e Prata 925",
    description: "Correntes, pulseiras e relógios em ouro 18K e prata 925, com garantia.",
    images: ["/images/og.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0908",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      {/* extensões do navegador injetam atributos no body */}
      <body suppressHydrationWarning>
        {/* decide antes da pintura se a abertura aparece (já vista nesta sessão = não) */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
        <Intro />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
