/**
 * Coordenação entre a tela de abertura e o resto do site.
 * A intro marca `<html data-intro="done">` e dispara `intro:done`; o hero e o
 * header esperam esse sinal para começar as próprias entradas.
 */

export const INTRO_KEY = "alejoias:intro";

export function isIntroDone() {
  return typeof document !== "undefined" && document.documentElement.dataset.intro === "done";
}

/** Executa `cb` quando a intro terminar (ou já, se ela não vai rodar). Retorna o cancelamento. */
export function onIntroDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (isIntroDone()) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("intro:done", handler, { once: true });
  return () => window.removeEventListener("intro:done", handler);
}

export function markIntroDone() {
  document.documentElement.dataset.intro = "done";
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* modo privado sem storage: só não lembra entre páginas */
  }
  window.dispatchEvent(new Event("intro:done"));
}

/**
 * Script que roda antes da pintura: se a intro já foi vista nesta sessão ou o
 * visitante prefere menos movimento, a tela de abertura nem aparece.
 */
export const INTRO_BOOT_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="done"}}catch(e){}`;
