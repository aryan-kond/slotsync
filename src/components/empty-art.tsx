export function EmptyIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 180" fill="none" className={className} aria-hidden>
      <circle cx="120" cy="92" r="78" fill="#EAF2FF" />
      <circle cx="40" cy="62" r="6" fill="#FFD9A8" />
      <circle cx="208" cy="40" r="4" fill="#C9F0E0" />
      <circle cx="30" cy="130" r="3" fill="#C9F0E0" />
      {/* calendar */}
      <rect
        x="62"
        y="40"
        width="116"
        height="102"
        rx="16"
        fill="#fff"
        stroke="#D5E3FB"
        strokeWidth="2"
      />
      <rect x="62" y="40" width="116" height="28" rx="16" fill="#006BFF" />
      <rect x="62" y="54" width="116" height="14" fill="#006BFF" />
      <rect x="88" y="32" width="8" height="16" rx="4" fill="#0B3558" opacity=".85" />
      <rect x="144" y="32" width="8" height="16" rx="4" fill="#0B3558" opacity=".85" />
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2, 3, 4].map((col) => {
          const selected = row === 1 && col === 2;
          const soft = (row === 0 && col === 3) || (row === 2 && col === 1);
          return (
            <circle
              key={`${row}-${col}`}
              cx={84 + col * 18}
              cy={88 + row * 18}
              r={selected ? 6 : 3.5}
              fill={selected ? "#006BFF" : soft ? "#9CC3FF" : "#D5E3FB"}
            />
          );
        }),
      )}
      {/* clock */}
      <circle cx="170" cy="132" r="30" fill="#fff" stroke="#006BFF" strokeWidth="4" />
      <path
        d="M170 132V114M170 132l13 6"
        stroke="#0B3558"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="170" cy="132" r="3" fill="#0B3558" />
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
