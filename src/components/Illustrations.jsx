// Custom flat-style illustrations (no external images) in the GLP21 palette.

export function IllustrationSunrise({ className = "", ...p }) {
  return (
    <svg viewBox="0 0 300 220" className={className} {...p}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6F1E7" />
          <stop offset="100%" stopColor="#E4F0E3" />
        </linearGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9DFCC" />
          <stop offset="100%" stopColor="#8FB79B" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="300" height="220" rx="24" fill="url(#sky)" />
      <circle cx="150" cy="120" r="52" fill="url(#sun)" />
      <g stroke="#1F3A2E" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round">
        <line x1="150" y1="40" x2="150" y2="20" />
        <line x1="95" y1="60" x2="82" y2="47" />
        <line x1="205" y1="60" x2="218" y2="47" />
      </g>
      <path
        d="M0 190C40 165 70 200 110 178C150 156 170 195 210 172C240 155 265 178 300 165V220H0Z"
        fill="#1F3A2E"
      />
      <path
        d="M0 205C45 188 75 210 115 196C155 182 175 208 215 194C245 184 270 200 300 190V220H0Z"
        fill="#2F5344"
      />
      <path
        d="M150 150c-18 4-30-8-30-24 16 0 26 8 30 24Z"
        fill="#F6F1E7"
      />
    </svg>
  );
}

export function IllustrationAnalysis({ className = "", ...p }) {
  return (
    <svg viewBox="0 0 220 220" className={className} {...p}>
      <defs>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8FB79B" />
          <stop offset="100%" stopColor="#1F3A2E" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="95" fill="#E4F0E3" />
      <circle cx="110" cy="110" r="72" fill="none" stroke="#C9DFCC" strokeWidth="10" />
      <circle
        cx="110"
        cy="110"
        r="72"
        fill="none"
        stroke="url(#ring)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="320"
        strokeDashoffset="120"
        transform="rotate(-90 110 110)"
      />
      <circle cx="110" cy="110" r="42" fill="#1F3A2E" />
      <g fill="#F6F1E7">
        <circle cx="95" cy="105" r="5" />
        <circle cx="125" cy="105" r="5" />
        <path d="M92 122c6 8 30 8 36 0" stroke="#F6F1E7" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      <g fill="#8FB79B">
        <circle cx="45" cy="55" r="6" />
        <circle cx="175" cy="60" r="4" />
        <circle cx="185" cy="150" r="5" />
        <circle cx="35" cy="150" r="4" />
      </g>
    </svg>
  );
}

export function IllustrationBalance({ className = "", ...p }) {
  return (
    <svg viewBox="0 0 260 220" className={className} {...p}>
      <ellipse cx="130" cy="205" rx="90" ry="12" fill="#E4F0E3" />
      <path
        d="M130 18c-30 0-46 24-46 52 0 16 6 26 6 40 0 26-18 30-18 58 0 20 26 30 58 30s58-10 58-30c0-28-18-32-18-58 0-14 6-24 6-40 0-28-16-52-46-52Z"
        fill="#2F5344"
      />
      <ellipse cx="130" cy="118" rx="30" ry="26" fill="#8FB79B" opacity="0.9" />
      <circle cx="130" cy="118" r="14" fill="#F6F1E7" />
      <g fill="#1F3A2E">
        <circle cx="60" cy="70" r="8" />
        <circle cx="205" cy="60" r="6" />
        <circle cx="215" cy="150" r="7" />
        <circle cx="45" cy="145" r="5" />
      </g>
    </svg>
  );
}

export function IllustrationPlate({ className = "", ...p }) {
  return (
    <svg viewBox="0 0 260 200" className={className} {...p}>
      <ellipse cx="130" cy="100" rx="100" ry="88" fill="#F6F1E7" />
      <circle cx="130" cy="100" r="78" fill="#FFFFFF" />
      <circle cx="130" cy="100" r="78" fill="none" stroke="#EDE4D3" strokeWidth="3" />
      <path d="M130 100 L130 30 A70 70 0 0 1 191 65 Z" fill="#8FB79B" />
      <path d="M130 100 L191 65 A70 70 0 0 1 175 155 Z" fill="#1F3A2E" />
      <path d="M130 100 L175 155 A70 70 0 0 1 80 162 Z" fill="#C9DFCC" />
      <path d="M130 100 L80 162 A70 70 0 0 1 130 30 Z" fill="#EDE4D3" />
      <circle cx="130" cy="100" r="16" fill="#FFFFFF" />
    </svg>
  );
}

export function IllustrationNightRoutine({ className = "", ...p }) {
  return (
    <svg viewBox="0 0 260 180" className={className} {...p}>
      <rect x="0" y="0" width="260" height="180" rx="22" fill="#1F3A2E" />
      <circle cx="205" cy="45" r="26" fill="#F6F1E7" />
      <circle cx="196" cy="38" r="22" fill="#1F3A2E" />
      <g fill="#8FB79B">
        <circle cx="40" cy="35" r="2.5" />
        <circle cx="70" cy="55" r="2" />
        <circle cx="110" cy="30" r="2" />
        <circle cx="150" cy="50" r="2.5" />
      </g>
      <path
        d="M20 150c30-30 60-30 90 0 25-40 60-40 90-5"
        fill="none"
        stroke="#2F5344"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IllustrationActive({ className = "", ...p }) {
  return (
    <svg viewBox="0 0 220 180" className={className} {...p}>
      <rect x="0" y="0" width="220" height="180" rx="22" fill="#E4F0E3" />
      <circle cx="110" cy="90" r="58" fill="#C9DFCC" />
      <path
        d="M85 60c0-10 8-18 18-18 4-14 18-24 32-20 12 4 20 16 18 28 12 4 20 16 16 28-4 14-20 22-34 18-6 12-20 18-32 12-12-6-18-20-14-32-8-4-14-14-4-16Z"
        fill="#1F3A2E"
      />
      <circle cx="110" cy="90" r="10" fill="#F6F1E7" />
    </svg>
  );
}
