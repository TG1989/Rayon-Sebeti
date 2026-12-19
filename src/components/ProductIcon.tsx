import type { ProductKind } from "@/data/types";

// Hər məhsul növü üçün sadə illüstrasiya.
// Real fotolar əlavə olunanda kartlarda foto göstəriləcək, bu ikonlar isə məhsul siyahısında qalacaq.

const C = {
  leaf: "#3F7A4E",
  leafDark: "#1E4A34",
  orange: "#EE8A2A",
  orangeDark: "#C96A14",
  honey: "#E9A825",
  honeyLight: "#F6CF6A",
  cream: "#FFF6DF",
  brown: "#8A5A35",
  brownLight: "#B98456",
  red: "#B8473A",
  white: "#FFFFFF",
  glass: "#DCE9DF",
  blue: "#7FA5B5",
  lemon: "#F2D13D",
};

function Svg({ children, size }: { children: React.ReactNode; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const Leaf = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <path
    d="M0 0c4-5 11-6 14-5-1 4-6 9-14 5z"
    fill={C.leaf}
    transform={`translate(${x} ${y}) rotate(${r})`}
  />
);

/** x və y verilərsə, ikon başqa bir SVG-nin içində həmin nöqtəyə yerləşdirilir. */
export function ProductIcon({ kind, size = 48, x, y }: { kind: ProductKind; size?: number; x?: number; y?: number }) {
  const icon = drawIcon(kind, size);
  if (x === undefined && y === undefined) return icon;
  return <g transform={`translate(${x ?? 0} ${y ?? 0})`}>{icon}</g>;
}

function drawIcon(kind: ProductKind, size: number) {
  switch (kind) {
    case "mandarin":
      return (
        <Svg size={size}>
          <circle cx="24" cy="27" r="15" fill={C.orange} />
          <path d="M14 30a12 12 0 0 0 9 8" stroke={C.orangeDark} strokeWidth="2" fill="none" strokeLinecap="round" opacity=".5" />
          <circle cx="24" cy="13" r="2" fill={C.leafDark} />
          <Leaf x={25} y={13} r={-20} />
        </Svg>
      );
    case "orange":
      return (
        <Svg size={size}>
          <circle cx="24" cy="26" r="16" fill={C.orangeDark} />
          <circle cx="24" cy="26" r="16" fill={C.orange} opacity=".55" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={18 + (i % 3) * 6} cy={22 + Math.floor(i / 3) * 8} r="0.9" fill={C.orangeDark} />
          ))}
          <Leaf x={24} y={11} r={-35} />
        </Svg>
      );
    case "lemon":
      return (
        <Svg size={size}>
          <ellipse cx="24" cy="26" rx="16" ry="12" fill={C.lemon} transform="rotate(-20 24 26)" />
          <circle cx="37" cy="19" r="2.2" fill={C.lemon} />
          <Leaf x={12} y={16} r={-60} />
        </Svg>
      );
    case "honey":
      return (
        <Svg size={size}>
          <rect x="12" y="8" width="24" height="6" rx="2" fill={C.brown} />
          <path d="M11 16h26v20a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6z" fill={C.honey} />
          <path d="M11 16h26v6c-4 3-6-2-9 1s-5-1-8 1-6-2-9 0z" fill={C.honeyLight} />
          <rect x="17" y="27" width="14" height="8" rx="1.5" fill={C.cream} />
        </Svg>
      );
    case "butter":
      return (
        <Svg size={size}>
          <path d="M8 30l20-10 12 6-20 10z" fill={C.honeyLight} />
          <path d="M8 30v6l12 6v-6z" fill="#E7B94A" />
          <path d="M20 36v6l20-10v-6z" fill={C.honey} />
          <path d="M14 28l3 6" stroke={C.cream} strokeWidth="1.5" strokeLinecap="round" />
        </Svg>
      );
    case "cheese":
      return (
        <Svg size={size}>
          <path d="M8 32l28-16 4 6v14L8 40z" fill="#F4E6C4" />
          <path d="M8 32l32-10v14L8 40z" fill="#E9D3A0" />
          <circle cx="20" cy="34" r="2" fill="#D4B979" />
          <circle cx="31" cy="31" r="1.6" fill="#D4B979" />
        </Svg>
      );
    case "meat":
      return (
        <Svg size={size}>
          <path d="M10 26c0-9 9-14 18-13s12 8 10 15-10 12-18 10-10-6-10-12z" fill={C.red} />
          <path d="M16 26c2-5 8-7 13-6" stroke="#E7A89A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="31" cy="30" r="3.5" fill={C.cream} />
        </Svg>
      );
    case "herbs":
      return (
        <Svg size={size}>
          <path d="M24 42V20M24 34l-8-12M24 30l8-12M24 38l-12-8M24 38l11-9" stroke={C.leafDark} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="16" cy="20" r="5" fill={C.leaf} />
          <circle cx="32" cy="17" r="5" fill={C.leaf} />
          <circle cx="24" cy="14" r="5.5" fill="#5D9A63" />
          <circle cx="11" cy="29" r="4" fill="#5D9A63" />
          <circle cx="36" cy="28" r="4" fill={C.leaf} />
          <rect x="20" y="36" width="8" height="4" rx="1" fill={C.brownLight} />
        </Svg>
      );
    case "chickpeas":
      return (
        <Svg size={size}>
          {[
            [16, 22], [26, 19], [34, 25], [20, 31], [30, 33], [14, 34], [25, 26],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="5.5" fill="#E2C38C" />
              <path d={`M${x - 2} ${y - 3}q2 2 0 5`} stroke="#C9A46A" strokeWidth="1" fill="none" />
            </g>
          ))}
        </Svg>
      );
    case "walnut":
      return (
        <Svg size={size}>
          <ellipse cx="24" cy="25" rx="13" ry="15" fill={C.brownLight} />
          <path d="M24 10v30" stroke={C.brown} strokeWidth="1.6" />
          <path d="M17 17c3 3-2 6 1 9s-1 6 1 9M31 17c-3 3 2 6-1 9s1 6-1 9" stroke={C.brown} strokeWidth="1.3" fill="none" />
        </Svg>
      );
    case "tea":
      return (
        <Svg size={size}>
          <path d="M10 22h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" fill={C.white} stroke={C.leafDark} strokeWidth="1.6" />
          <path d="M34 25h3a4 4 0 0 1 0 8h-4" stroke={C.leafDark} strokeWidth="1.6" fill="none" />
          <path d="M12 24h20v5a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" fill="#B3542B" />
          <Leaf x={18} y={16} r={-50} />
          <Leaf x={24} y={14} r={-110} />
        </Svg>
      );
    case "jam":
      return (
        <Svg size={size}>
          <path d="M13 12h22l-2 6H15z" fill="#F1E6CF" />
          <path d="M11 10h26v3H11z" fill={C.red} />
          <rect x="12" y="18" width="24" height="24" rx="5" fill="#8E2F3B" />
          <rect x="16" y="25" width="16" height="9" rx="1.5" fill={C.cream} />
        </Svg>
      );
    case "feijoa":
      return (
        <Svg size={size}>
          <ellipse cx="24" cy="27" rx="11" ry="14" fill="#5E8C3E" />
          <ellipse cx="24" cy="27" rx="6" ry="9" fill="#86AE5A" opacity=".55" />
          <path d="M21 13l3-3 3 3" stroke="#3B5E28" strokeWidth="2" fill="none" strokeLinecap="round" />
        </Svg>
      );
    case "eggs":
      return (
        <Svg size={size}>
          <ellipse cx="18" cy="28" rx="8" ry="10.5" fill="#EBD2AE" />
          <ellipse cx="30" cy="26" rx="8" ry="10.5" fill={C.white} stroke="#E4D9C4" />
          <path d="M6 34h36l-3 8H9z" fill={C.brownLight} />
        </Svg>
      );
    case "rice":
      return (
        <Svg size={size}>
          <path d="M14 14h20l4 8v16a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V22z" fill="#E9DCC0" />
          <path d="M14 14h20l-2-4H16z" fill="#CDBB94" />
          <rect x="15" y="25" width="18" height="9" rx="1.5" fill={C.leaf} />
          <path d="M19 29.5h10" stroke={C.cream} strokeWidth="1.5" strokeLinecap="round" />
        </Svg>
      );
    case "fish":
      return (
        <Svg size={size}>
          <path d="M6 24c6-9 20-11 30-2l6-6v16l-6-6C26 35 12 33 6 24z" fill="#B88A4E" />
          <path d="M6 24c6-9 20-11 30-2-8 2-20 3-30 2z" fill="#D2A86A" />
          <circle cx="13" cy="22.5" r="1.6" fill="#3A2A1A" />
        </Svg>
      );
    case "hazelnut":
      return (
        <Svg size={size}>
          {[
            [17, 26], [31, 24], [24, 34],
          ].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 7} ${y}a7 8 0 0 0 14 0c0-5-3-9-7-10-4 1-7 5-7 10z`} fill="#A8683A" />
              <path d={`M${x - 7} ${y + 1}a7 6 0 0 0 14 0`} fill="#C88A55" />
              <path d={`M${x - 3} ${y - 9}l3 -3 3 3`} stroke={C.leafDark} strokeWidth="1.6" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </Svg>
      );
    case "chestnut":
      return (
        <Svg size={size}>
          <path d="M9 30c0-10 7-18 15-18s15 8 15 18c0 6-7 10-15 10S9 36 9 30z" fill="#7A3E22" />
          <path d="M9 30c0 6 7 10 15 10s15-4 15-10c-4 2-9 3-15 3s-11-1-15-3z" fill="#D9B98A" />
          <path d="M17 19c3-3 6-4 9-3" stroke="#A9653F" strokeWidth="2" fill="none" strokeLinecap="round" />
        </Svg>
      );
    case "persimmon":
      return (
        <Svg size={size}>
          <ellipse cx="24" cy="28" rx="16" ry="13" fill="#E0662A" />
          <ellipse cx="19" cy="24" rx="5" ry="3" fill="#F09A5C" opacity=".6" />
          <path d="M24 15l-7-2 4 5-6 2 7 1M24 15l7-2-4 5 6 2-7 1" fill={C.leafDark} />
          <rect x="23" y="10" width="2" height="5" rx="1" fill={C.brown} />
        </Svg>
      );
    default:
      return null;
  }
}
