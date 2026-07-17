/**
 * Global ambient — friend mid-page pattern.
 * Fixed layer is intentionally quiet: deep navy/black + dull tinted wash.
 * Bright orbs live only on Hero and Contact (local to those sections).
 */
export function Ambient() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Near-black base with a little brand hue (not pure #000) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.145 0.022 265), oklch(0.12 0.018 268) 45%, oklch(0.13 0.02 265))",
        }}
      />

      {/* Dull multi-hue wash — colorful family, low chroma (not bright mid) */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `
            radial-gradient(ellipse 90% 50% at 50% -5%, oklch(0.28 0.08 265 / 0.35), transparent 55%),
            radial-gradient(ellipse 60% 40% at 100% 40%, oklch(0.26 0.07 295 / 0.12), transparent 50%),
            radial-gradient(ellipse 55% 35% at 0% 70%, oklch(0.24 0.06 220 / 0.1), transparent 50%)
          `,
        }}
      />

      {/* Very subtle grid for depth, heavily masked */}
      <div className="absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
    </div>
  );
}
