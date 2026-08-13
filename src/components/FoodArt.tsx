import type { ArtKind } from "@/lib/art";

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill="#6f1f18" />
      <path d="M9 24.5c0-1.4 1.1-2.5 2.5-2.5h17c1.4 0 2.5 1.1 2.5 2.5S29.9 27 28.5 27h-17C10.1 27 9 25.9 9 24.5Z" fill="#fff8f0" />
      <path d="M10.5 21c0-5.2 4.6-9 9.5-9s9.5 3.8 9.5 9H10.5Z" fill="#f2b768" />
      <circle cx="15.5" cy="16.5" r="0.9" fill="#fff8f0" />
      <circle cx="20" cy="14.5" r="0.9" fill="#fff8f0" />
      <circle cx="24.5" cy="16.5" r="0.9" fill="#fff8f0" />
      <rect x="9.5" y="19.5" width="21" height="2.4" rx="1.2" fill="#4c8a3f" />
    </svg>
  );
}

export function CartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.6L20.5 8H6.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="21" r="1.4" fill="currentColor" />
      <circle cx="17" cy="21" r="1.4" fill="currentColor" />
    </svg>
  );
}

function BurgerArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="88" rx="34" ry="5" fill="rgba(20,10,5,0.12)" />
      <path d="M12 44 Q12 18 50 16 Q88 18 88 44 Q88 53 77 53 H23 Q12 53 12 44Z" fill="#f2b768" />
      <path d="M12 44 Q12 47 15 49 H85 Q88 47 88 44 Q88 40 84 40 H16 Q12 40 12 44Z" fill="#e3a05a" />
      <circle cx="26" cy="27" r="1.6" fill="#fff8f0" />
      <circle cx="38" cy="22" r="1.6" fill="#fff8f0" />
      <circle cx="50" cy="20" r="1.6" fill="#fff8f0" />
      <circle cx="62" cy="22" r="1.6" fill="#fff8f0" />
      <circle cx="74" cy="27" r="1.6" fill="#fff8f0" />
      <path d="M13 55 Q50 66 87 55 Q83 65 74 65 H26 Q17 65 13 55Z" fill="#4c8a3f" />
      <circle cx="24" cy="58" r="5" fill="#d62828" />
      <circle cx="76" cy="58" r="5" fill="#d62828" />
      <path d="M16 61 Q50 71 84 61 L82 69 Q50 76 18 69Z" fill="#e7b73a" />
      <rect x="14" y="66" width="72" height="14" rx="6" fill="#7a4a2b" />
      <rect x="22" y="70" width="16" height="2.2" rx="1.1" fill="#5c3620" />
      <rect x="46" y="70" width="16" height="2.2" rx="1.1" fill="#5c3620" />
      <rect x="70" y="70" width="10" height="2.2" rx="1.1" fill="#5c3620" />
      <rect x="16" y="80" width="68" height="15" rx="7.5" fill="#e3a05a" />
    </svg>
  );
}

function FriesArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="90" rx="30" ry="5" fill="rgba(20,10,5,0.12)" />
      <g>
        <rect x="30" y="20" width="7" height="52" rx="2" transform="rotate(-6 33.5 46)" fill="#f2c14e" />
        <rect x="40" y="14" width="7" height="58" rx="2" transform="rotate(-2 43.5 43)" fill="#f7d774" />
        <rect x="50" y="12" width="7" height="60" rx="2" fill="#f2c14e" />
        <rect x="60" y="15" width="7" height="57" rx="2" transform="rotate(3 63.5 43.5)" fill="#f7d774" />
        <rect x="68" y="21" width="7" height="51" rx="2" transform="rotate(7 71.5 46.5)" fill="#f2c14e" />
      </g>
      <path d="M22 60 H78 L74 92 Q50 97 26 92Z" fill="#d62828" />
      <path d="M22 60 H78 L76 68 H24Z" fill="#fff8f0" />
    </svg>
  );
}

function ShakeArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="90" rx="26" ry="5" fill="rgba(20,10,5,0.12)" />
      <path d="M30 34 H70 L64 90 Q50 95 36 90Z" fill="#fbeee0" />
      <path d="M30 34 H70 L68 46 H32Z" fill="#e8a3b8" />
      <path d="M36 46 H64 L60 88 Q50 91 40 88Z" fill="#f6d3de" opacity="0.6" />
      <path d="M26 26 Q50 14 74 26 Q74 34 68 34 H32 Q26 34 26 26Z" fill="#fff8f0" />
      <rect x="60" y="8" width="7" height="34" rx="3.5" transform="rotate(18 63.5 25)" fill="#d62828" />
      <circle cx="45" cy="16" r="5" fill="#c81d3f" />
      <rect x="44" y="8" width="2" height="8" rx="1" fill="#4c8a3f" />
    </svg>
  );
}

function DrinkArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="90" rx="24" ry="5" fill="rgba(20,10,5,0.12)" />
      <path d="M33 30 H67 L61 88 Q50 92 39 88Z" fill="#e3e9f0" />
      <path d="M33 30 H67 L65 42 H35Z" fill="#d62828" />
      <path d="M39 42 H61 L57 84 Q50 87 43 84Z" fill="#bcd4ea" opacity="0.7" />
      <rect x="30" y="24" width="40" height="8" rx="4" fill="#6f1f18" />
      <rect x="58" y="6" width="6" height="26" rx="3" transform="rotate(14 61 19)" fill="#f2b768" />
    </svg>
  );
}

function BurgerPhoto({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src="/photos/burger-hero.jpg"
      alt="Smashed beef burger"
      className={`${className ?? ""} rounded-xl object-cover`}
    />
  );
}

export function FoodArt({ kind, className }: { kind: ArtKind; className?: string }) {
  switch (kind) {
    case "burger":
      return <BurgerPhoto className={className} />;
    case "fries":
      return <FriesArt className={className} />;
    case "shake":
      return <ShakeArt className={className} />;
    case "drink":
      return <DrinkArt className={className} />;
    default:
      return <BurgerArt className={className} />;
  }
}
