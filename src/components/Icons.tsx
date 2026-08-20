import type { SVGProps } from "react";
import type { CategoryId } from "../data/games";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size?: number) => ({
  width: size ?? 20,
  height: size ?? 20,
  viewBox: "0 0 24 24",
  fill: "none" as const,
});

export const IconPlay = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3c-.7-.4-1.6.1-1.6.9Z" fill="currentColor" />
  </svg>
);

export const IconHeart = ({ size, filled, ...p }: P & { filled?: boolean }) => (
  <svg {...base(size)} {...p}>
    <path
      d="M12 21C7.2 16.9 2 13.1 2 8.7 2 5.6 4.4 3.5 7 3.5c1.9 0 3.6 1 5 2.9 1.4-1.9 3.1-2.9 5-2.9 2.6 0 5 2.1 5 5.2C22 13.1 16.8 16.9 12 21Z"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 2}
      strokeLinejoin="round"
    />
  </svg>
);

export const IconDice = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="8.2" cy="8.2" r="1.6" fill="currentColor" />
    <circle cx="15.8" cy="8.2" r="1.6" fill="currentColor" />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    <circle cx="8.2" cy="15.8" r="1.6" fill="currentColor" />
    <circle cx="15.8" cy="15.8" r="1.6" fill="currentColor" />
  </svg>
);

export const IconSearch = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
    <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const IconArrowLeft = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M19 12H5m6 6-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconExternal = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M14 4h6v6M20 4l-9 9M19 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconLink = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M10 14a4.8 4.8 0 0 0 7.5.5l2-2a4.8 4.8 0 0 0-6.8-6.8l-1.2 1.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M14 10a4.8 4.8 0 0 0-7.5-.5l-2 2a4.8 4.8 0 0 0 6.8 6.8l1.2-1.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconStar = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 2.8 14.8 8.6l6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9L12 2.8Z" fill="currentColor" />
  </svg>
);

export const IconFlame = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 22a7 7 0 0 1-7-7c0-3.5 2.3-5.6 3.6-7.4.9-1.2 1.6-2.5 1.4-4.6 2.6 1.2 4.1 3.4 4.3 5.9.9-.7 1.4-1.7 1.3-2.9C17.4 7.6 19 10.6 19 13.5a7 7 0 0 1-7 8.5Zm0-2.2a3.6 3.6 0 0 0 3.6-3.6c0-1.9-1.2-3.2-2.4-4.4-.4-.4-.8-.9-1.2-1.4-.4.5-.8 1-1.2 1.4-1.2 1.2-2.4 2.5-2.4 4.4A3.6 3.6 0 0 0 12 19.8Z" fill="currentColor" />
  </svg>
);

export const IconClose = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const IconChevronL = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M14.5 5.5 8 12l6.5 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconChevronR = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M9.5 5.5 16 12l-6.5 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconCheck = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M4.5 12.5 10 18 19.5 6.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconSparkle = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 2.5c.6 3.9 2 6.5 3.4 7.9 1.4 1.4 4 2 6.1 2.1v1c-2.1.1-4.7.7-6.1 2.1-1.4 1.4-2.8 4-3.4 7.9h-1c-.6-3.9-2-6.5-3.4-7.9-1.4-1.4-4-2-6.1-2.1v-1c2.1-.1 4.7-.7 6.1-2.1 1.4-1.4 2.8-4 3.4-7.9h1Z" fill="currentColor" transform="translate(0 -0.5) scale(0.95)" />
  </svg>
);

export const IconClock = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v5.2l3.4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- kategori ---------- */

export const IconPuzzle = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M10 3.5a2 2 0 1 1 4 0V5h4.5v4.5h-1.5a2 2 0 1 0 0 4h1.5V18h-4.5v1.5a2 2 0 1 1-4 0V18H5.5v-4.5H7a2 2 0 1 0 0-4H5.5V5H10V3.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
);

export const IconSwords = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M4 4l7.5 7.5M4 4v3.5M4 4h3.5M20 4l-7.5 7.5M20 4v3.5M20 4h-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.5 14.5 4 17m3-1 2.5 2.5M17.5 14.5 20 17m-3-1-2.5 2.5M7 17l-2 2m12-2 2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconFlag = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5.5 3v18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M5.5 4h13v9h-13z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M5.5 4h4.3v4.5H5.5zM14.2 4h4.3v4.5h-4.3zM9.8 8.5h4.4V13H9.8zM5.5 8.5h4.3V13H5.5zM14.2 8.5h4.3V13h-4.3z" fill="currentColor" opacity="0.45" />
  </svg>
);

export const IconGhostRetro = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5 20v-9a7 7 0 0 1 14 0v9l-2.4-1.9-2.3 1.9-2.3-1.9L9.7 20l-2.3-1.9L5 20Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="9.5" cy="10.5" r="1.5" fill="currentColor" />
    <circle cx="14.5" cy="10.5" r="1.5" fill="currentColor" />
  </svg>
);

export const IconRook = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6 21h12M7 21v-2.5h10V21M8 18.5v-2h8v2M8.5 16.5 9.5 9h5l1 7.5M8 9h8M8 9V5.5h2.5V7h3V5.5H16V9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconCube = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 2.8 4 6.9v10.2l8 4.1 8-4.1V6.9l-8-4.1Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="m4 6.9 8 4.1 8-4.1M12 11v10.2" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
);

export const IconYandex = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="12" r="9.5" fill="currentColor" opacity="0.16" />
    <path d="M13.9 19h-2.6v-6.1l-3.9-7.2h2.9l2.4 4.8 2.2-4.8h2.7l-3.7 7.4V19Z" fill="currentColor" />
  </svg>
);

export const CategoryIcon = ({ id, size, ...p }: P & { id: CategoryId }) => {
  switch (id) {
    case "puzzle":
      return <IconPuzzle size={size} {...p} />;
    case "aksi":
      return <IconSwords size={size} {...p} />;
    case "balapan":
      return <IconFlag size={size} {...p} />;
    case "retro":
      return <IconGhostRetro size={size} {...p} />;
    case "strategi":
      return <IconRook size={size} {...p} />;
    case "simulasi":
      return <IconCube size={size} {...p} />;
  }
};

/* ---------- logo ---------- */

export const LogoMark = ({ size = 34, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...p}>
    <rect x="2.5" y="8" width="27" height="16.5" rx="8" fill="#FFC93C" />
    <rect x="2.5" y="8" width="27" height="16.5" rx="8" fill="none" stroke="#0C121E" strokeOpacity="0.25" strokeWidth="1.4" />
    <rect x="7.4" y="14.8" width="7.6" height="3" rx="1.2" fill="#0C121E" />
    <rect x="9.7" y="12.5" width="3" height="7.6" rx="1.2" fill="#0C121E" />
    <circle cx="20.6" cy="13.6" r="2" fill="#FF6B5E" />
    <circle cx="24.8" cy="17.6" r="2" fill="#3DDC97" />
  </svg>
);

export const IconGamepad = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" stroke="currentColor" strokeWidth="2" />
    <path d="M7 10.5v3M5.5 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="15" cy="10.8" r="1.2" fill="currentColor" />
    <circle cx="17.8" cy="13.2" r="1.2" fill="currentColor" />
  </svg>
);
