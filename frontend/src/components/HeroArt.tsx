// Decorative city-and-homes illustration for the hero. Pure SVG, no image files needed.
const towers: [number, number, number][] = [[0, 90, 250], [95, 70, 330], [170, 100, 210], [275, 80, 300], [360, 110, 380], [475, 70, 240], [550, 95, 320], [650, 75, 270], [730, 105, 400], [840, 80, 290], [925, 100, 340], [1030, 70, 260], [1105, 95, 360], [1205, 85, 300], [1295, 145, 330]];
const houses = [60, 260, 470, 690, 900, 1110, 1310];

export default function HeroArt() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1f3a" /><stop offset=".6" stopColor="#16396a" /><stop offset="1" stopColor="#1d4ed8" /></linearGradient>
        <pattern id="win" width="16" height="20" patternUnits="userSpaceOnUse"><rect x="4" y="5" width="7" height="9" rx="1" fill="#bfdbfe" opacity=".35" /></pattern>
      </defs>
      <rect width="1440" height="640" fill="url(#sky)" />
      <circle cx="1130" cy="150" r="120" fill="#34d399" opacity=".10" />
      <circle cx="1130" cy="150" r="60" fill="#6ee7b7" opacity=".16" />
      <g>{towers.map(([x, w, h], i) => (<g key={i}><rect x={x} y={560 - h} width={w} height={h + 80} fill={i % 2 ? "#1e3a8a" : "#1e40af"} opacity=".55" /><rect x={x} y={560 - h} width={w} height={h} fill="url(#win)" /></g>))}</g>
      <rect y="560" width="1440" height="80" fill="#0b1f3a" />
      <g>{houses.map((x, i) => (
        <g key={i} transform={`translate(${x} 0)`}>
          <polygon points="0,540 55,490 110,540" fill="#10b981" opacity=".85" />
          <rect x="10" y="540" width="90" height="62" fill="#0f2a52" />
          <rect x="22" y="552" width="18" height="18" fill="#fde68a" opacity=".8" />
          <rect x="68" y="552" width="18" height="18" fill="#fde68a" opacity=".55" />
          <rect x="46" y="574" width="16" height="28" fill="#16396a" />
        </g>))}</g>
      <g fill="#059669" opacity=".55">{[170, 380, 590, 810, 1010, 1230, 1400].map((x) => (<g key={x}><rect x={x - 3} y="560" width="6" height="40" fill="#064e3b" /><circle cx={x} cy="552" r="22" /></g>))}</g>
    </svg>
  );
}
