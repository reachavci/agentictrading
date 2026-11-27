import { useId } from "react";

/**
 * Large rounded frame with a soft "sky" background: pale slate-blue at the top fading to a warm
 * off-white, plus a faint grain made with an inline SVG noise filter. No images are loaded.
 * Put white cards inside it so they stand out.
 */
export default function ImagePanel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={`relative isolate overflow-hidden rounded-3xl bg-gradient-to-b from-panel-sky via-panel-mist to-panel-warm ${className}`}>
      {/* Grain (decorative) */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.16] mix-blend-multiply">
        <filter id={`grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${id})`} />
      </svg>
      {children}
    </div>
  );
}
