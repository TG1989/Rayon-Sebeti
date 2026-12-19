function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="15" r="8" fill="#D97745" />
      <path d="M21 7.5c2.5-3.5 7-4 9-3.2-.8 2.6-4.2 5.6-9 3.2z" fill="#245343" />
      <path d="M4 18h32l-3.2 15.2A4 4 0 0 1 28.9 36H11.1a4 4 0 0 1-3.9-2.8z" fill="#183D32" />
      <path d="M10 24h20M11 29.5h18" stroke="#F7F5EE" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`text-[1.1rem] font-extrabold leading-none tracking-[-0.02em] ${light ? "text-cream" : "text-forest"}`}>
        Rayon Səbəti
      </span>
    </span>
  );
}
