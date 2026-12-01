import Link from "next/link";

export function Logo() {
  return (
    <Link href="#top" className="flex items-center gap-2.5" aria-label="Muhib home">
      <svg width="36" height="36" viewBox="0 0 512 512" aria-hidden="true">
        <rect width="512" height="512" rx="104" fill="#F2D44B" />
        <g
          fill="none"
          stroke="#0B1F3A"
          strokeWidth="14"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <circle cx="242" cy="229" r="146" />
          <circle cx="242" cy="229" r="116" />
          <circle cx="241" cy="188" r="31" />
          <path d="M179 292Q179 242 241 242Q303 242 303 292Z" />
        </g>
        <line x1="340" y1="344" x2="392" y2="396" stroke="#0B1F3A" strokeWidth="50" strokeLinecap="round" />
        <line x1="340" y1="344" x2="392" y2="396" stroke="#8B4513" strokeWidth="26" strokeLinecap="round" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight">Muhib</span>
    </Link>
  );
}