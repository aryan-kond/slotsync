export function EmptyScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 230"
      fill="none"
      stroke="#0b3558"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {/* sparkles */}
      <path d="M52 52v14M45 59h14" stroke="#006bff" />
      <path d="M312 40v12M306 46h12" stroke="#8f6dfd" />
      <path d="M180 30v10M175 35h10" stroke="#0ed2da" />
      <circle cx="326" cy="96" r="4" stroke="#0ed2da" />
      <circle cx="30" cy="110" r="4" stroke="#8f6dfd" />

      {/* left person, on the phone */}
      <path d="M65 104C63 80 78 72 90 72c14 0 24 10 22 30" />
      <circle cx="88" cy="108" r="24" />
      <circle cx="80" cy="106" r="1.8" fill="#0b3558" stroke="none" />
      <circle cx="96" cy="106" r="1.8" fill="#0b3558" stroke="none" />
      <path d="M80 116q8 7 16 0" />
      <path d="M80 131v25M96 131v25" />
      <path d="M40 230C40 182 62 156 88 156C114 156 136 182 136 230" />
      <rect x="120" y="92" width="14" height="30" rx="4" fill="#fff" stroke="#006bff" />
      <path d="M127 122C134 138 130 150 118 162" />

      {/* right person, on the phone */}
      <path d="M295 104C297 80 282 72 270 72c-14 0-24 10-22 30" />
      <circle cx="272" cy="108" r="24" />
      <circle cx="264" cy="106" r="1.8" fill="#0b3558" stroke="none" />
      <circle cx="280" cy="106" r="1.8" fill="#0b3558" stroke="none" />
      <path d="M264 116q8 7 16 0" />
      <path d="M264 131v25M280 131v25" />
      <path d="M224 230C224 182 246 156 272 156C298 156 320 182 320 230" />
      <rect x="226" y="92" width="14" height="30" rx="4" fill="#fff" stroke="#006bff" />
      <path d="M233 122C226 138 230 150 242 162" />

      {/* booking confirmed between them */}
      <path d="M138 108h10M212 108h10" stroke="#006bff" strokeDasharray="2 6" />
      <rect x="152" y="84" width="56" height="52" rx="10" fill="#fff" />
      <path d="M152 102h56M168 78v12M192 78v12" />
      <path d="M168 120l8 8 16-17" stroke="#006bff" strokeWidth="4" />
    </svg>
  );
}
