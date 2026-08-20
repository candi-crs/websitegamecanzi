import type { CSSProperties } from "react";

/* Lapisan latar: grid titik, pendar warna, dan bentuk game yang melayang pelan. */

const float = (rot: string, delay: string): CSSProperties =>
  ({ "--rot": rot, animationDelay: delay } as CSSProperties);

export default function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dotgrid absolute inset-0 opacity-70" />
      <div className="absolute -left-44 -top-44 h-[560px] w-[560px] rounded-full bg-sun/[0.05] blur-3xl" />
      <div className="absolute -bottom-52 -right-44 h-[600px] w-[600px] rounded-full bg-mint/[0.05] blur-3xl" />
      <div className="absolute right-1/4 top-28 h-80 w-80 rounded-full bg-coral/[0.045] blur-3xl" />
      <div className="absolute bottom-1/4 left-1/5 h-64 w-64 rounded-full bg-aqua/[0.04] blur-3xl" />

      {/* bentuk melayang */}
      <svg viewBox="0 0 24 24" className="anim-floaty absolute left-[6%] top-[22%] h-9 w-9 text-line" style={float("-8deg", "0s")}>
        <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M7 10.5v3M5.5 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="15" cy="10.8" r="1.2" fill="currentColor" />
        <circle cx="17.8" cy="13.2" r="1.2" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 24 24" className="anim-floaty absolute right-[8%] top-[16%] h-7 w-7 text-line" style={float("12deg", "1.2s")}>
        <path d="M12 2.8 14.8 8.6l6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9L12 2.8Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="anim-floaty absolute left-[12%] bottom-[18%] hidden h-8 w-8 text-line md:block" style={float("6deg", "2s")}>
        <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="anim-floaty absolute right-[14%] bottom-[26%] hidden h-10 w-10 text-line md:block" style={float("-14deg", "0.6s")}>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2.4" fill="none" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 24 24" className="anim-floaty absolute left-[46%] top-[58%] hidden h-6 w-6 text-line lg:block" style={float("18deg", "1.7s")}>
        <path d="M4 20 20 4M9 20h11V9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
