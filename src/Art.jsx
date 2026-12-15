// Ilustraciones propias (SVG) de dashboards, paneles y monitores de servidor.
const Defs = () => (
  <defs>
    <linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00d1ff" /><stop offset="1" stopColor="#7b61ff" /></linearGradient>
    <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#00d1ff" stopOpacity=".35" /><stop offset="1" stopColor="#00d1ff" stopOpacity="0" /></linearGradient>
  </defs>
)
const Frame = ({ children, title }) => (
  <svg viewBox="0 0 320 150" role="img" aria-label={title} className="art-svg">
    <Defs />
    <rect x="1" y="1" width="318" height="148" rx="12" fill="#0b1120" stroke="#2a3a55" />
    <circle cx="14" cy="12" r="3" fill="#ff5f57" /><circle cx="25" cy="12" r="3" fill="#febc2e" /><circle cx="36" cy="12" r="3" fill="#28c840" />
    {children}
  </svg>
)

const bars = [38, 56, 44, 70, 52, 84, 64, 92]

export default function Art({ kind }) {
  if (kind === 'dashboard') {
    return (
      <Frame title="Ilustración de un dashboard con métricas y gráficas">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={14 + i * 100} y="26" width="92" height="34" rx="8" fill="#1e293b" />
            <rect x={22 + i * 100} y="33" width="30" height="5" rx="2.5" fill="#64748b" />
            <rect x={22 + i * 100} y="43" width="52" height="9" rx="3" fill={i === 1 ? '#7b61ff' : '#00d1ff'} />
          </g>
        ))}
        <rect x="14" y="68" width="136" height="74" rx="8" fill="#111a2e" />
        {bars.map((h, i) => (
          <rect key={i} className="art-bar" style={{ animationDelay: `${i * 0.12}s` }} x={22 + i * 16} y={134 - h * 0.7} width="9" height={h * 0.7} rx="2" fill="url(#ag)" />
        ))}
        <rect x="158" y="68" width="148" height="74" rx="8" fill="#111a2e" />
        <path d="M166 124 L190 104 L214 112 L238 88 L262 96 L298 76 L298 134 L166 134Z" fill="url(#ar)" />
        <path className="art-line" d="M166 124 L190 104 L214 112 L238 88 L262 96 L298 76" fill="none" stroke="#00d1ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="298" cy="76" r="3.5" fill="#fff" />
      </Frame>
    )
  }
  if (kind === 'admin') {
    return (
      <Frame title="Ilustración de un panel de administración con tabla de usuarios">
        <rect x="10" y="22" width="52" height="120" rx="8" fill="#111a2e" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="18" y={32 + i * 20} width="36" height="8" rx="4" fill={i === 1 ? 'url(#ag)' : '#243247'} />)}
        <rect x="70" y="22" width="240" height="18" rx="6" fill="#1e293b" />
        <rect x="78" y="28" width="60" height="6" rx="3" fill="#64748b" />
        <rect x="262" y="25" width="42" height="12" rx="6" fill="url(#ag)" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="70" y={48 + i * 24} width="240" height="20" rx="6" fill="#111a2e" />
            <circle cx="84" cy={58 + i * 24} r="6" fill={['#00d1ff', '#7b61ff', '#28c840', '#febc2e'][i]} opacity=".85" />
            <rect x="96" y={55 + i * 24} width={70 - i * 6} height="6" rx="3" fill="#94a3b8" />
            <rect x="190" y={55 + i * 24} width="34" height="6" rx="3" fill="#475569" />
            <rect x="258" y={53 + i * 24} width="40" height="10" rx="5" fill={i === 2 ? '#ff5f5733' : '#28c84033'} stroke={i === 2 ? '#ff5f57' : '#28c840'} />
          </g>
        ))}
      </Frame>
    )
  }
  return (
    <Frame title="Ilustración de un monitor de servidor con CPU, RAM y usuarios">
      {[['CPU', '#ff8a3d', 'M0 22 L20 16 L40 20 L60 8 L80 14 L100 6'], ['RAM', '#c58bff', 'M0 18 L20 17 L40 15 L60 16 L80 12 L100 11'], ['USERS', '#00d1ff', 'M0 24 L20 20 L40 22 L60 12 L80 10 L100 4']].map(([name, color, d], i) => (
        <g key={name} transform={`translate(${14 + i * 100} 26)`}>
          <rect width="92" height="52" rx="8" fill="#111a2e" />
          <text x="8" y="14" fontSize="8" fill="#94a3b8" fontFamily="monospace">{name}</text>
          <path d={d} transform="translate(-4 20) scale(.92 1)" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="art-line" />
        </g>
      ))}
      <rect x="14" y="86" width="292" height="56" rx="8" fill="#111a2e" />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="22" x2="298" y1={94 + i * 11} y2={94 + i * 11} stroke="#1e293b" />)}
      <path d="M22 130 L52 116 L82 122 L112 104 L142 110 L172 98 L202 114 L232 100 L262 106 L298 94 L298 136 L22 136Z" fill="url(#ar)" />
      <path className="art-line" d="M22 130 L52 116 L82 122 L112 104 L142 110 L172 98 L202 114 L232 100 L262 106 L298 94" fill="none" stroke="#00d1ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="art-pulse" cx="298" cy="94" r="4" fill="#3ddc97" />
    </Frame>
  )
}
