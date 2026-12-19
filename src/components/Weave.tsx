import { useId } from "react";

/**
 * Hörmə səbət toxuması: çubuqlar növbə ilə bir-birinin altından və üstündən keçir.
 * Saytın "səbət" motivi: bölmələrin sərhədində və səbət kartlarının ağzında işlənir.
 */
export function Weave({ className = "", rows = 2 }: { className?: string; rows?: number }) {
  const id = useId();
  const h = rows * 8;
  return (
    <svg className={`block w-full ${className}`} height={h} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="24" height="16" patternUnits="userSpaceOnUse">
          <rect width="24" height="16" fill="#8f6534" />
          <rect x="0.5" y="0.5" width="11" height="7" rx="3.5" fill="#c9a06a" />
          <rect x="12.5" y="0.5" width="11" height="7" rx="3.5" fill="#a2763f" />
          <rect x="-5.5" y="8.5" width="11" height="7" rx="3.5" fill="#a2763f" />
          <rect x="6.5" y="8.5" width="11" height="7" rx="3.5" fill="#c9a06a" />
          <rect x="18.5" y="8.5" width="11" height="7" rx="3.5" fill="#a2763f" />
          <path d="M2 2.5h8M14 2.5h8M8.5 10.5h8" stroke="#e2c08e" strokeWidth="1" strokeLinecap="round" opacity=".7" />
        </pattern>
      </defs>
      <rect width="100%" height={h} fill={`url(#${id})`} />
    </svg>
  );
}

/** Səbətin qulpu: kartın üstündə qövs. */
export function BasketHandle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" preserveAspectRatio="none" overflow="visible" className={className} aria-hidden="true" focusable="false">
      <path d="M18 80 C 18 -22, 182 -22, 182 80" fill="none" stroke="#8f6534" strokeWidth="11" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d="M18 80 C 18 -22, 182 -22, 182 80" fill="none" stroke="#c9a06a" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d="M18 80 C 18 -22, 182 -22, 182 80" fill="none" stroke="#a2763f" strokeWidth="7" strokeLinecap="butt" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
