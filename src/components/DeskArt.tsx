import { useId } from "react";

export function ExecutiveSeal({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 100 100"
      className={`executive-seal ${className}`}
      aria-hidden="true"
    >
      <defs>
        <path id={id} d="M 15,50 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
      </defs>
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle
        cx="50"
        cy="50"
        r="31"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <text fill="currentColor" fontSize="7.1" letterSpacing="2.2">
        <textPath href={`#${id}`} startOffset="0%">
          THE EXECUTIVE OFFICE · THE RESOLUTE DESK ·{" "}
        </textPath>
      </text>
      <g fill="currentColor">
        <path d="M47 43 42 38 36 37 17 29 22 39 34 45 21 40 25 48 36 51 25 49 29 56 40 57 36 63 44 60 48 69 50 64 53 70 57 60 65 63 61 57 72 56 76 49 65 51 77 47 81 39 67 45 80 37 84 28 63 37 57 38 53 43 54 35 50 31 46 34Z" />
        <path d="m43 68-7 7 12-3 2 5 3-5 12 3-9-8Z" />
      </g>
      <path
        d="M43 47h15v10l-7.5 7-7.5-7Z"
        fill="#24241f"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M47 49v9m4-9v13m4-13v9"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m50 21 1.1 3.3h3.5l-2.8 2 1.1 3.2-2.9-2-2.8 2 1.1-3.2-2.8-2H49Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Portrait({
  index,
  className = "",
}: {
  index: number;
  className?: string;
}) {
  return (
    <div className={`portrait-clip ${className}`}>
      <div
        className="portrait-photo"
        style={
          index === 6
            ? {
                backgroundImage: "url('/images/president.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center 28%",
              }
            : {
                backgroundPosition: `${(index % 3) * 50}% ${index < 3 ? "0%" : "100%"}`,
              }
        }
      />
      <span className="paperclip" />
    </div>
  );
}

export function Signature({
  animated = false,
  className = "",
}: {
  animated?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`sharpie-signature ${animated ? "signature-animated" : ""} ${className}`}
      viewBox="0 0 360 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="m10 66 51-44-20 56 37-50-8 43 36-57-19 67 37-53-14 47 37-62-22 72 38-53-13 38 25-25 9 23 23-40-8 38 22-25-1 25 23-37-5 32 22-23 2 24 19-35-3 25 18-16 1 17 40-33M47 88 332 54m-103 29 72-1"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ShredderArt({ active }: { active: boolean }) {
  return (
    <svg
      className={`shredder-art ${active ? "device-active" : ""}`}
      viewBox="0 0 240 205"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="steel" x1="0" x2="1">
          <stop stopColor="#777970" />
          <stop offset=".16" stopColor="#c0bfb0" />
          <stop offset=".48" stopColor="#8c8c81" />
          <stop offset=".85" stopColor="#b0b0a3" />
          <stop offset="1" stopColor="#62645c" />
        </linearGradient>
        <linearGradient id="lid" x2="0" y2="1">
          <stop stopColor="#dedbd0" />
          <stop offset="1" stopColor="#76776e" />
        </linearGradient>
        <linearGradient id="bin" x2="0" y2="1">
          <stop stopColor="#151817" />
          <stop offset="1" stopColor="#353932" />
        </linearGradient>
      </defs>
      <ellipse cx="123" cy="187" rx="104" ry="13" fill="#000" opacity=".4" />
      <path
        d="m38 64 166-4-9 119-20 13-130-9Z"
        fill="url(#steel)"
        stroke="#181c19"
        strokeWidth="3"
      />
      <path
        d="m45 80 130 1-4 94-116-5Z"
        fill="#55594e"
        stroke="#c0bda9"
        strokeWidth="2"
      />
      <path d="m53 87 113 1-3 79-105-4Z" fill="url(#bin)" />
      <g stroke="#a8a992" strokeWidth="2" opacity=".48">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`m${57 + i * 9} 91-3 66`} />
        ))}
      </g>
      <g fill="#ddd5bc" opacity=".6">
        <path d="m66 136 6-25 3 46-7 2Z" />
        <path d="m92 157-7-52 8 8 4 47Z" />
        <path d="m109 160 10-47 5-6-7 55Z" />
        <path d="m139 161-5-34 7-13 5 48Z" />
      </g>
      <path
        d="m25 38 35-21 141 5 17 28-13 30-177-5Z"
        fill="url(#lid)"
        stroke="#34372f"
        strokeWidth="3"
      />
      <path
        d="m26 39 175 4 16 9-11 24-178-3Z"
        fill="url(#steel)"
        stroke="#4c4f44"
        strokeWidth="1"
      />
      <path
        d="m52 35 136 4-10 9-133-4Z"
        fill="#151813"
        stroke="#53574b"
        strokeWidth="2"
      />
      <path d="m70 9 86 3 16 31-90-2Z" fill="#e3d7b8" stroke="#6d6450" />
      <path
        d="m82 18 60 2m-55 7 53 2m-48 7 56 2"
        stroke="#857d67"
        strokeWidth="2"
      />
      <circle cx="191" cy="57" r="3.5" fill={active ? "#f1ec68" : "#b24838"} />
      <path d="M43 66h28m7 1h7" stroke="#363c32" strokeWidth="3" />
      <rect
        x="91"
        y="175"
        width="47"
        height="9"
        rx="1"
        fill="#282b23"
        stroke="#9a9a87"
      />
      <circle cx="44" cy="81" r="2" fill="#32382c" />
      <circle cx="190" cy="84" r="2" fill="#32382c" />
    </svg>
  );
}

export function ToiletArt({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 240 205"
      className={`toilet-art ${active ? "flushing" : ""}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="porcelain">
          <stop stopColor="#b5b4a8" />
          <stop offset=".35" stopColor="#f6f2df" />
          <stop offset=".8" stopColor="#e5e0ce" />
          <stop offset="1" stopColor="#a8a89b" />
        </linearGradient>
        <linearGradient id="toiletGold">
          <stop stopColor="#735327" />
          <stop offset=".4" stopColor="#e0c378" />
          <stop offset=".6" stopColor="#f9dda0" />
          <stop offset="1" stopColor="#91713e" />
        </linearGradient>
      </defs>
      <ellipse cx="119" cy="188" rx="80" ry="11" fill="#000" opacity=".4" />
      <path
        d="m63 15 109 1 8 65-121 1Z"
        fill="url(#porcelain)"
        stroke="#6c6752"
        strokeWidth="2"
      />
      <path
        d="m59 12 115 2 4 10-120-1Z"
        fill="url(#toiletGold)"
        stroke="#745d30"
        strokeWidth="2"
      />
      <rect
        x="150"
        y="33"
        width="21"
        height="7"
        rx="3"
        fill="url(#toiletGold)"
      />
      <path
        d="M78 117q10 34 1 59l-11 11h103l-12-13q-7-22 5-56"
        fill="url(#porcelain)"
        stroke="#8b8776"
        strokeWidth="2"
      />
      <path
        d="M59 77q-17-63 56-65 66 3 62 65"
        fill="#d5d0be"
        stroke="url(#toiletGold)"
        strokeWidth="6"
      />
      <ellipse
        cx="118"
        cy="107"
        rx="76"
        ry="51"
        fill="url(#porcelain)"
        stroke="url(#toiletGold)"
        strokeWidth="7"
      />
      <ellipse
        cx="118"
        cy="103"
        rx="58"
        ry="34"
        fill="#949a91"
        stroke="#e7e4d2"
        strokeWidth="6"
      />
      <ellipse cx="118" cy="109" rx="43" ry="23" fill="#8dada7" />
      <g
        className="toilet-water"
        fill="none"
        stroke="#d3e4d5"
        strokeWidth="2.5"
      >
        <path d="M91 105c21-26 69 7 32 17-25 8-46-15-19-24 22-9 43 12 18 17-12 3-15-6-6-7" />
        <path d="m83 111 4 6m57-17 6 7" />
      </g>
      <path d="m84 174 72 1" stroke="#b99a58" strokeWidth="2" />
    </svg>
  );
}

export function ApprovedTray({
  count,
  active,
  documentLabel,
}: {
  count: number;
  active: boolean;
  documentLabel: string;
}) {
  return (
    <div
      className={`approved-tray ${active ? "receiving" : ""}`}
      aria-hidden="true"
    >
      <div className="tray-back" />
      <div className="tray-sheet sheet-three" />
      <div className="tray-sheet sheet-two" />
      <div className="tray-sheet sheet-one">
        <span>{documentLabel}</span>
        <i />
        <i />
        <i />
        <Signature />
      </div>
      <div className="tray-front">
        <span>{String(count).padStart(2, "0")}</span>
      </div>
      <div className="tray-rail rail-left" />
      <div className="tray-rail rail-right" />
    </div>
  );
}

export function PaperStrips({ flush = false }: { flush?: boolean }) {
  return (
    <div
      className={`paper-strips ${flush ? "flushed-strips" : ""}`}
      aria-hidden="true"
    >
      {Array.from({ length: 14 }, (_, index) => (
        <i
          key={index}
          style={
            {
              "--i": index,
              left: `${15 + index * 5}%`,
              animationDelay: `${index * 0.025}s`,
              transform: `rotate(${index * 7 - 30}deg)`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
