export function EmptyScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 230" fill="none" className={className} aria-hidden>
      <ellipse cx="180" cy="120" rx="150" ry="100" fill="#EAF2FF" />
      <circle cx="40" cy="48" r="6" fill="#FFD9A8" />
      <circle cx="326" cy="36" r="4" fill="#C9F0E0" />
      <circle cx="338" cy="172" r="5" fill="#E3D9FF" />

      {/* person on the left */}
      <path d="M14 230c0-34 22-52 48-52s48 18 48 52z" fill="#006BFF" />
      <rect x="55" y="164" width="14" height="18" rx="6" fill="#F3C7A3" />
      <circle cx="62" cy="146" r="22" fill="#F3C7A3" />
      <path d="M39 144c-2-20 11-31 25-31 15 0 24 11 22 31-7-9-20-13-47 0z" fill="#0B3558" />

      {/* person on the right */}
      <path d="M250 230c0-34 22-52 48-52s48 18 48 52z" fill="#8F6DFD" />
      <circle cx="298" cy="142" r="27" fill="#2B1B14" />
      <rect x="291" y="164" width="14" height="18" rx="6" fill="#D9A27E" />
      <circle cx="298" cy="146" r="21" fill="#D9A27E" />
      <path d="M277 142c2-17 14-22 22-22 12 0 20 8 21 22-9-7-24-9-43 0z" fill="#2B1B14" />

      {/* booking card */}
      <rect
        x="112"
        y="30"
        width="136"
        height="168"
        rx="20"
        fill="#fff"
        stroke="#DCE8FB"
        strokeWidth="2"
      />
      <circle cx="134" cy="56" r="10" fill="#EAF2FF" />
      <rect x="152" y="49" width="60" height="7" rx="3.5" fill="#0B3558" opacity=".8" />
      <rect x="152" y="61" width="38" height="6" rx="3" fill="#CFE0FA" />
      <rect
        x="128"
        y="88"
        width="104"
        height="26"
        rx="13"
        fill="#fff"
        stroke="#006BFF"
        strokeWidth="1.5"
      />
      <rect x="128" y="122" width="104" height="26" rx="13" fill="#006BFF" />
      <rect
        x="128"
        y="156"
        width="104"
        height="26"
        rx="13"
        fill="#fff"
        stroke="#006BFF"
        strokeWidth="1.5"
      />
      <g fontFamily="inherit" fontSize="12" fontWeight="600" textAnchor="middle">
        <text x="180" y="105" fill="#006BFF">
          10:00am
        </text>
        <text x="180" y="139" fill="#fff">
          11:00am
        </text>
        <text x="180" y="173" fill="#006BFF">
          1:00pm
        </text>
      </g>
      <circle cx="244" cy="135" r="13" fill="#22C55E" stroke="#fff" strokeWidth="3" />
      <path
        d="M238 135l4 4 8-9"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// A simplified, Google Calendar-style icon
export function GoogleCalendarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect x="6" y="6" width="36" height="36" rx="4" fill="#fff" />
      <path d="M10 6h24v8H14v20H6V10a4 4 0 0 1 4-4z" fill="#4285F4" />
      <path d="M34 6l8 8h-8z" fill="#1967D2" />
      <path d="M34 14h8v20h-8z" fill="#FBBC04" />
      <path d="M34 34h8v4a4 4 0 0 1-4 4h-4z" fill="#EA4335" />
      <path d="M6 34h28v8H10a4 4 0 0 1-4-4z" fill="#34A853" />
      <text
        x="24"
        y="29.5"
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill="#4285F4"
        fontFamily="Arial, sans-serif"
      >
        31
      </text>
    </svg>
  );
}
