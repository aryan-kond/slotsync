export function EmptyScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 320"
      fill="none"
      stroke="#0b3558"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M16 294H544" stroke="#cfd9e6" />

      {/* sparkles */}
      <g stroke="#8f6dfd">
        <path d="M520 100v10M515 105h10" />
        <circle cx="40" cy="108" r="3" stroke="#0ed2da" />
      </g>
      <path d="M300 22v10M295 27h10" stroke="#006bff" />

      {/* timezone chips + dashed links */}
      <path d="M116 45C136 45 140 60 152 64" stroke="#006bff" strokeDasharray="2 6" />
      <path d="M444 45C424 45 420 60 408 64" stroke="#8f6dfd" strokeDasharray="2 6" />
      <g strokeWidth="2">
        <rect x="20" y="30" width="96" height="30" rx="15" fill="#fff" />
        <rect x="444" y="30" width="96" height="30" rx="15" fill="#fff" />
      </g>
      <circle cx="36" cy="45" r="4" fill="#0ed2da" stroke="none" />
      <circle cx="460" cy="45" r="4" fill="#8f6dfd" stroke="none" />
      <g fill="#0b3558" stroke="none" fontFamily="inherit" fontSize="13" fontWeight="600">
        <text x="48" y="50">
          IST 10:00
        </text>
        <text x="472" y="50">
          EST 23:30
        </text>
      </g>

      {/* calendar window */}
      <rect x="150" y="40" width="260" height="190" rx="14" fill="#fff" />
      <path d="M150 68H410" />
      <g strokeWidth="1.5">
        <circle cx="168" cy="54" r="3.5" />
        <circle cx="180" cy="54" r="3.5" />
        <circle cx="192" cy="54" r="3.5" />
      </g>
      <path d="M212 54h52" strokeWidth="3" />
      <path d="M336 54h46" stroke="#cfd9e6" strokeWidth="3" />
      <path d="M184 80h12M229 80h12M274 80h12M318 80h12M363 80h12" stroke="#cfd9e6" />
      <g stroke="#e3eaf3" strokeWidth="1.5">
        <path d="M213 88v128M258 88v128M302 88v128M347 88v128" />
        <path d="M168 120h224M168 152h224M168 184h224" />
      </g>
      <g strokeWidth="1.5">
        <rect x="172" y="124" width="37" height="24" rx="6" fill="#eaf2ff" stroke="#006bff" />
        <rect x="262" y="92" width="37" height="24" rx="6" fill="#eaf2ff" stroke="#006bff" />
        <rect x="306" y="156" width="37" height="24" rx="6" fill="#eaf2ff" stroke="#006bff" />
        <rect x="351" y="124" width="37" height="24" rx="6" fill="#f1ecff" stroke="#8f6dfd" />
        <rect x="217" y="156" width="37" height="24" rx="6" fill="#006bff" stroke="#006bff" />
      </g>
      <path d="M226 168l5 5 10-11" stroke="#fff" />
      <path d="M246 170v20l5-5 4 9 4-2-4-9h7z" fill="#fff" strokeWidth="1.5" />

      {/* share link pill */}
      <rect
        x="170"
        y="246"
        width="132"
        height="30"
        rx="15"
        fill="#fff"
        stroke="#006bff"
        strokeWidth="2"
      />
      <text
        x="236"
        y="265"
        textAnchor="middle"
        fill="#006bff"
        stroke="none"
        fontFamily="Consolas, Menlo, monospace"
        fontSize="12"
      >
        slotsync/you
      </text>

      {/* booked toast */}
      <rect x="318" y="210" width="140" height="46" rx="12" fill="#fff" />
      <circle cx="342" cy="233" r="11" fill="#22c55e" stroke="none" />
      <path d="M336 233l4 4 8-9" stroke="#fff" />
      <text
        x="362"
        y="231"
        fill="#0b3558"
        stroke="none"
        fontFamily="inherit"
        fontSize="13"
        fontWeight="700"
      >
        Booked!
      </text>
      <path d="M362 242h60" stroke="#cfd9e6" strokeWidth="3" />

      {/* plant */}
      <path d="M124 294l4-24h22l4 24z" fill="#fff" />
      <path
        d="M139 270c-12-10-14-24-4-34 12 8 14 22 4 34zM139 270c10-8 20-8 26-2-8 8-18 8-26 2zM139 270c-8-6-18-6-24 0 8 6 16 6 24 0z"
        fill="#eaf2ff"
      />

      {/* person left, pointing at the calendar */}
      <path d="M62 150c0-9 8-12 20-12s20 3 20 12l2 54H60z" fill="#eaf2ff" />
      <path d="M70 204v86M94 204v86M70 292h-9M94 292h9" />
      <path d="M82 132v6" />
      <circle cx="82" cy="118" r="14" fill="#fff" />
      <path d="M68 116c0-12 7-18 15-18s13 6 13 18c-6-6-18-9-28 0z" fill="#0b3558" />
      <path d="M100 150l26-8 22-12" />
      <circle cx="150" cy="129" r="2.5" fill="#0b3558" />
      <path d="M64 150l-6 32" />
      <rect x="50" y="180" width="10" height="18" rx="2.5" fill="#fff" />

      {/* person right, confirming on phone */}
      <path d="M474 150c0-9 8-12 20-12s20 3 20 12l8 66h-56z" fill="#f1ecff" />
      <path d="M484 216v76M504 216v76M484 292h-9M504 292h9" />
      <path d="M494 132v6" />
      <circle cx="494" cy="118" r="14" fill="#fff" />
      <path d="M480 116c0-12 7-18 15-18s13 6 13 18c-6-6-18-9-28 0z" fill="#0b3558" />
      <circle cx="494" cy="98" r="6" fill="#0b3558" />
      <path d="M474 152l-26-8-30-10" />
      <circle cx="416" cy="133" r="2.5" fill="#0b3558" />
      <path d="M514 152l12 22" />
      <rect x="522" y="170" width="16" height="28" rx="3.5" fill="#fff" />
      <path d="M526 184l4 4 7-8" stroke="#006bff" />
    </svg>
  );
}
