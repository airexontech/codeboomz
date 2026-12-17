import React from 'react';

// Original vector cover art for blog posts (no stock photos, ~2 KB each).
// `type` picks the motif; every cover shares the brand navy/blue palette
// and the dotted "pulse brackets" texture.

const NAVY = '#0b1736';
const BLUE = '#1650e6';
const SKY = '#6f95ff';
const PALE = '#dbe5ff';

const THEMES = {
  role: ['#0b1736', '#1650e6'],
  compare: ['#0b1736', '#283f8f'],
  roadmap: ['#0d2a7a', '#1650e6'],
  interview: ['#111c44', '#3b4fd8'],
  projects: ['#0b1736', '#0f5bd8'],
  versus: ['#1a1f4d', '#1650e6'],
};

function Card({ x, y, w, h, title, sub, hl }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="22" fill={hl ? BLUE : '#ffffff'} opacity={hl ? 1 : 0.96} />
      <circle cx={x + 40} cy={y + 44} r="16" fill={hl ? '#ffffff' : PALE} />
      <text x={x + 28} y={y + 98} fontFamily="Outfit, Inter, sans-serif" fontWeight="700" fontSize="26" fill={hl ? '#fff' : NAVY}>{title}</text>
      {sub && <text x={x + 28} y={y + 128} fontFamily="Inter, sans-serif" fontSize="18" fill={hl ? PALE : '#64748b'}>{sub}</text>}
    </g>
  );
}

function Motif({ type }) {
  switch (type) {
    case 'role':
      return (
        <g>
          <path d="M370 330 H470 M730 330 H830" stroke={SKY} strokeWidth="4" strokeDasharray="10 10" />
          <Card x={130} y={250} w={240} h={160} title="Customer" sub="Data, people, systems" />
          <Card x={470} y={230} w={260} h={200} title="FDE" sub="Builds and ships" hl />
          <Card x={830} y={250} w={240} h={160} title="AI platform" sub="LLMs, agents, RAG" />
        </g>
      );
    case 'compare':
      return (
        <g>
          {[['Software', [150, 90, 40]], ['Solutions', [90, 150, 60]], ['FDE', [150, 150, 150]]].map(([label, bars], i) => {
            const x0 = 190 + i * 290;
            return (
              <g key={label}>
                <rect x={x0 - 30} y={200} width={240} height={300} rx="22" fill="#fff" opacity={label === 'FDE' ? 1 : 0.94} />
                {bars.map((h, j) => (
                  <rect key={j} x={x0 + j * 62} y={430 - h} width="40" height={h} rx="10" fill={label === 'FDE' ? BLUE : j === 0 ? SKY : PALE} />
                ))}
                <text x={x0} y={475} fontFamily="Outfit, Inter, sans-serif" fontWeight="700" fontSize="24" fill={NAVY}>{label}</text>
              </g>
            );
          })}
        </g>
      );
    case 'roadmap': {
      const pts = [[170, 460], [320, 370], [470, 430], [620, 320], [770, 380], [920, 270], [1050, 320]];
      return (
        <g>
          <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} fill="none" stroke={SKY} strokeWidth="6" strokeLinejoin="round" strokeDasharray="2 14" strokeLinecap="round" />
          {pts.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={i === pts.length - 1 ? 40 : 30} fill={i === pts.length - 1 ? '#fff' : BLUE} stroke="#fff" strokeWidth="4" />
              <text x={x} y={y + 9} textAnchor="middle" fontFamily="Outfit, Inter, sans-serif" fontWeight="700" fontSize="26" fill={i === pts.length - 1 ? BLUE : '#fff'}>{i + 1}</text>
            </g>
          ))}
        </g>
      );
    }
    case 'interview':
      return (
        <g>
          <rect x="180" y="210" width="460" height="150" rx="30" fill="#fff" />
          <path d="M240 360 l-10 50 l60 -50 z" fill="#fff" />
          <rect x="220" y="255" width="300" height="18" rx="9" fill={PALE} />
          <rect x="220" y="295" width="220" height="18" rx="9" fill={PALE} />
          <rect x="560" y="330" width="460" height="150" rx="30" fill={BLUE} />
          <path d="M960 480 l10 50 l-60 -50 z" fill={BLUE} />
          <rect x="600" y="375" width="320" height="18" rx="9" fill={SKY} />
          <rect x="600" y="415" width="240" height="18" rx="9" fill={SKY} />
          <text x="925" y="290" fontFamily="Outfit, Inter, sans-serif" fontWeight="800" fontSize="120" fill="#fff" opacity="0.9">?</text>
        </g>
      );
    case 'projects':
      return (
        <g>
          {Array.from({ length: 6 }).map((_, i) => {
            const x = 170 + (i % 3) * 300;
            const y = 200 + Math.floor(i / 3) * 170;
            const hl = i === 1;
            return (
              <g key={i}>
                <rect x={x} y={y} width="260" height="140" rx="20" fill={hl ? BLUE : '#fff'} />
                <rect x={x + 24} y={y + 26} width="44" height="44" rx="12" fill={hl ? '#fff' : PALE} />
                <rect x={x + 84} y={y + 32} width="140" height="14" rx="7" fill={hl ? SKY : PALE} />
                <rect x={x + 84} y={y + 56} width="100" height="14" rx="7" fill={hl ? SKY : PALE} />
                <rect x={x + 24} y={y + 96} width="200" height="14" rx="7" fill={hl ? SKY : '#eef3ff'} />
              </g>
            );
          })}
        </g>
      );
    case 'versus':
    default:
      return (
        <g>
          <rect x="150" y="220" width="370" height="240" rx="26" fill="#fff" />
          <text x="335" y="355" textAnchor="middle" fontFamily="Outfit, Inter, sans-serif" fontWeight="800" fontSize="58" fill={NAVY}>Java</text>
          <text x="335" y="400" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="22" fill="#64748b">Full Stack</text>
          <rect x="680" y="220" width="370" height="240" rx="26" fill={BLUE} />
          <text x="865" y="355" textAnchor="middle" fontFamily="Outfit, Inter, sans-serif" fontWeight="800" fontSize="58" fill="#fff">FDE</text>
          <text x="865" y="400" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="22" fill={PALE}>AI in production</text>
          <circle cx="600" cy="340" r="52" fill={NAVY} stroke="#fff" strokeWidth="5" />
          <text x="600" y="356" textAnchor="middle" fontFamily="Outfit, Inter, sans-serif" fontWeight="800" fontSize="40" fill="#fff">VS</text>
        </g>
      );
  }
}

export default function BlogCover({ type = 'role', label, className = '' }) {
  const [from, to] = THEMES[type] || THEMES.role;
  const id = `bg-${type}`;
  return (
    <svg className={`cb-blog-cover ${className}`} viewBox="0 0 1200 630" role="img" aria-label={label || 'Article illustration'}
      preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <pattern id={`${id}-dots`} width="34" height="34" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.2" fill="#ffffff" opacity="0.08" />
        </pattern>
      </defs>
      <rect width="1200" height="630" fill={`url(#${id})`} />
      <rect width="1200" height="630" fill={`url(#${id}-dots)`} />
      <circle cx="1080" cy="80" r="220" fill="#ffffff" opacity="0.05" />
      <Motif type={type} />
    </svg>
  );
}
