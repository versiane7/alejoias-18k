/* eslint-disable @next/next/no-img-element */

/**
 * Logo oficial da Alê Joias (diamante coroado + assinatura), vetorizado a
 * partir da foto de perfil do Instagram. Arquivo: public/brand/logo-ale-joias.svg
 * Proporção do arquivo: 980 × 440.
 */
export function Logo({ height = 44, className = "" }: { height?: number; className?: string }) {
  return (
    <img
      className={`logo ${className}`}
      src="/brand/logo-ale-joias.svg"
      alt="Alê Joias"
      width={Math.round((height * 980) / 440)}
      height={height}
      draggable={false}
    />
  );
}
