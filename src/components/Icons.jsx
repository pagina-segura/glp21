const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconHome = (p) => (
  <svg {...base} {...p}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9a1 1 0 0 0 1 1H9v-5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5h2.5a1 1 0 0 0 1-1v-9" />
  </svg>
);

export const IconChecklist = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
    <path d="m8.5 10 1.7 1.7L13.5 8" />
    <path d="M8.5 15.5h7" />
  </svg>
);

export const IconChart = (p) => (
  <svg {...base} {...p}>
    <path d="M4 20V10" />
    <path d="M11 20V4" />
    <path d="M18 20v-7" />
    <path d="M3 20h18" />
  </svg>
);

export const IconGift = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="9" width="16" height="11" rx="1.5" />
    <path d="M4 9h16v3.5H4z" />
    <path d="M12 9v11" />
    <path d="M12 9c-1.2-2.6-2.8-4-4.2-4C6.4 5 6 6 6.4 7.1 7 8.6 9 9 12 9Z" />
    <path d="M12 9c1.2-2.6 2.8-4 4.2-4 1.4 0 1.8 1 1.4 2.1C17 8.6 15 9 12 9Z" />
  </svg>
);

export const IconBook = (p) => (
  <svg {...base} {...p}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21Z" />
    <path d="M4 5.5v15.5" />
  </svg>
);

export const IconSettings = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M19.4 13.8a7.6 7.6 0 0 0 0-3.6l1.9-1.4-2-3.5-2.2.8a7.7 7.7 0 0 0-3.1-1.8L13.6 2h-3.2l-.4 2.3a7.7 7.7 0 0 0-3.1 1.8l-2.2-.8-2 3.5 1.9 1.4a7.6 7.6 0 0 0 0 3.6l-1.9 1.4 2 3.5 2.2-.8a7.7 7.7 0 0 0 3.1 1.8l.4 2.3h3.2l.4-2.3a7.7 7.7 0 0 0 3.1-1.8l2.2.8 2-3.5Z" />
  </svg>
);

export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const IconArrowLeft = (p) => (
  <svg {...base} {...p}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const IconDroplet = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11Z" />
  </svg>
);

export const IconLeaf = (p) => (
  <svg {...base} {...p}>
    <path d="M20 4C10 4 4 10 4 18c0 .6.4 1 1 1 8 0 14-6 14-15 0-.4 0-.7-.1-1Z" />
    <path d="M5 19c3-4 6-7 12-11" />
  </svg>
);

export const IconMoon = (p) => (
  <svg {...base} {...p}>
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
  </svg>
);

export const IconSparkles = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v4M12 17v4M4.2 12H2M22 12h-2.2M6 6l1.5 1.5M16.5 16.5 18 18M18 6l-1.5 1.5M7.5 16.5 6 18" />
    <circle cx="12" cy="12" r="3.2" />
  </svg>
);

export const IconFlame = (p) => (
  <svg {...base} {...p}>
    <path d="M12 2s-1 3.5-3.5 6C6 10.7 6 13 6 14a6 6 0 0 0 12 0c0-2-1-3.7-2-5-.2 1.5-1 2.5-1.7 2.5C15 11.5 15 8 12 2Z" />
  </svg>
);

export const IconChevronRight = (p) => (
  <svg {...base} {...p}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);
