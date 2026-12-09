/* Dados da Alê Joias (@alejoias18k).
   Troque aqui o número do WhatsApp e os textos: o site inteiro lê deste arquivo. */

export const SITE = {
  name: "Alê Joias",
  instagram: "https://www.instagram.com/alejoias18k/",
  handle: "@alejoias18k",
  /**
   * PREENCHER: número do WhatsApp com DDI + DDD, só dígitos (ex.: 5511999998888).
   * Enquanto estiver vazio, os botões abrem o Instagram da loja.
   */
  whatsapp: "",
} as const;

/** Link de atendimento: WhatsApp com mensagem pronta ou, sem número, o Instagram. */
export function contactLink(message = "Oi, Alê! Vi o site e queria ver algumas peças.") {
  if (!SITE.whatsapp) return SITE.instagram;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "#colecoes", label: "Peças" },
  { href: "#materiais", label: "Ouro e prata" },
  { href: "#relogios", label: "Relógios" },
  { href: "#contato", label: "Contato" },
] as const;

export interface Collection {
  id: string;
  name: string;
  metal: string;
  text: string;
  image: string;
  alt: string;
  position?: string;
}

export const COLLECTIONS: Collection[] = [
  {
    id: "correntes-ouro",
    name: "Correntes em ouro",
    metal: "Ouro 18K",
    text: "Grumet, cartier, veneziana, cordão baiano. Do fio fininho ao elo pesado.",
    image: "/images/correntes.webp",
    alt: "Correntes de ouro sobrepostas no colo, sobre blusa preta",
    position: "50% 40%",
  },
  {
    id: "pulseiras-ouro",
    name: "Pulseiras em ouro",
    metal: "Ouro 18K",
    text: "Trançadas, de elo e riviera. Ficam bem sozinhas ou junto com o relógio.",
    image: "/images/pulseira.webp",
    alt: "Pulseira trançada de ouro sobre tecido azul-marinho",
  },
  {
    id: "relogios",
    name: "Relógios",
    metal: "Clássicos e esportivos",
    text: "Clássicos, dourados e esportivos. Pergunte pelos modelos que chegaram.",
    image: "/images/relogio-mergulho.webp",
    alt: "Relógio de mergulho com mostrador dourado sobre couro",
  },
  {
    id: "correntes-prata",
    name: "Correntes em prata",
    metal: "Prata 925",
    text: "Prata de lei, com o carimbo 925 gravado na peça.",
    image: "/images/prata-grumet.webp",
    alt: "Corrente grumet de prata sobre pedra escura",
  },
  {
    id: "pulseiras-prata",
    name: "Pulseiras em prata",
    metal: "Prata 925",
    text: "Pro dia a dia, pra presentear ou pra montar um mix no pulso.",
    image: "/images/ig-pulseira-prata.webp",
    alt: "Pulseira de prata com pingente sobre madeira escura",
  },
];

export const GALLERY = [
  { src: "/images/ig-pingente.webp", alt: "Pingente dourado sobre camiseta preta", w: 1000, h: 1500 },
  { src: "/images/ig-ouro.webp", alt: "Vitrine com pulseiras e braceletes de ouro", w: 1000, h: 561 },
  { src: "/images/ig-estojo.webp", alt: "Anel de ouro em estojo preto", w: 1000, h: 1500 },
  { src: "/images/ig-silhueta.webp", alt: "Silhueta com corrente sob luz quente", w: 1200, h: 578 },
  { src: "/images/ig-anel-relogio.webp", alt: "Anel de ouro e relógio sobre mesa escura", w: 1000, h: 1500 },
  { src: "/images/ig-retrato.webp", alt: "Retrato com corrente prateada", w: 1000, h: 1309 },
  { src: "/images/ig-anel.webp", alt: "Anel dourado com pedras sobre tecido claro", w: 1000, h: 666 },
] as const;
