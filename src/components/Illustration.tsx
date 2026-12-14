import type { Art } from '../data/types'

function Eyes({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return <g transform={`translate(${x} ${y})`}><ellipse cx="-9" cy="0" rx="3" ry="5" fill="#30312e" /><ellipse cx="9" cy="0" rx="3" ry="5" fill="#30312e" /></g>
}

export default function Illustration({ kind, mini = false }: { kind: Art; mini?: boolean }) {
  const stroke = '#333b35'
  return <svg className={`illustration ${mini ? 'mini' : ''}`} viewBox="0 0 360 200" fill="none" aria-hidden="true">
    <ellipse cx="181" cy="170" rx="89" ry="8" fill={stroke} opacity=".07" />
    {kind === 'blocks' && <g className="art-float">
      <path d="M92 68 152 51 203 71 143 90Z" fill="#ffa274" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M92 68v48l51 24V90Z" fill="#ff865b" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="m143 90 60-19v47l-60 22Z" fill="#ffc5a0" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="m172 103 58-19 48 22-57 21Z" fill="#fcda6d" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M172 103v45l49 24v-45Z" fill="#edb946" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="m221 127 57-21v45l-57 21Z" fill="#ffe89e" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <Eyes x={116} y={101} /><Eyes x={244} y={142} />
      <path d="m239 47 4-13m11 20 12-6M84 135l-8 9" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="m214 41 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fffdf3" stroke={stroke} strokeWidth="1.5" />
    </g>}
    {kind === 'detective' && <g className="art-wiggle">
      <rect x="119" y="52" width="104" height="108" rx="13" transform="rotate(-8 119 52)" fill="#fffdf4" stroke={stroke} strokeWidth="2" />
      <path d="m136 73 37-5m-34 20 52-7m-50 22 32-5m-29 21 22-3" stroke="#bab59b" strokeWidth="3" strokeLinecap="round" />
      <path d="m221 124 31 35" stroke={stroke} strokeWidth="16" strokeLinecap="round" /><path d="m221 124 31 35" stroke="#c58e5f" strokeWidth="11" strokeLinecap="round" />
      <circle cx="204" cy="104" r="37" fill="#cae6d9" fillOpacity=".85" stroke={stroke} strokeWidth="3" />
      <circle cx="204" cy="104" r="30" stroke="white" strokeWidth="2" />
      <Eyes x={204} y={100} /><path d="M198 115q6 5 12-1" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="m95 60 4-12m-12 8 13 3m147 9 10-7" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
    {kind === 'agents' && <g>
      <path d="M124 108q50-65 107-1m-109 21q55 58 110-2" stroke={stroke} strokeWidth="2" strokeDasharray="5 6" />
      <g className="art-float"><rect x="144" y="37" width="73" height="63" rx="18" fill="#baa6e6" stroke={stroke} strokeWidth="2" /><path d="M180 37V25m-6 0h12" stroke={stroke} strokeWidth="2" strokeLinecap="round" /><Eyes x={181} y={63} /><path d="M171 79h18" stroke={stroke} strokeWidth="2" strokeLinecap="round" /></g>
      <rect x="77" y="108" width="73" height="57" rx="17" fill="#f3cf68" stroke={stroke} strokeWidth="2" /><Eyes x={114} y={132} /><path d="M105 146q9 8 18 0" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <rect x="213" y="108" width="73" height="57" rx="17" fill="#86bfa7" stroke={stroke} strokeWidth="2" /><Eyes x={250} y={132} /><path d="M242 147h16" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="m94 90-7-8m183 7 8-8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
    {kind === 'bulb' && <g className="art-float">
      <path d="M146 126c0-19-24-26-24-54a57 57 0 0 1 114 0c0 28-24 35-24 54Z" fill="#f5d477" stroke={stroke} strokeWidth="2.5" />
      <path d="m165 126-8-41 22 15 23-15-9 41" stroke={stroke} strokeWidth="2" strokeLinejoin="round" /><Eyes x={179} y={65} />
      <rect x="146" y="126" width="66" height="27" rx="7" fill="#fdf9e7" stroke={stroke} strokeWidth="2" /><path d="M156 137h45m-38 17q16 22 32 0" stroke={stroke} strokeWidth="2" />
      <path d="m95 50-16-6m26-14L95 17m162 25 14-9m-8 34 18-1" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
    {kind === 'steps' && <g>
      <path d="M83 154v-28h56V93h57V60h75v94Z" fill="#a8bfeb" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M84 126h54m2-33h56m0-33h74" stroke="#f9fcff" strokeWidth="4" />
      <g className="art-float"><circle cx="222" cy="39" r="19" fill="#ffe3a2" stroke={stroke} strokeWidth="2" /><Eyes x={222} y={38} /></g>
      <path d="m107 79 21-18 20 6 29-34m-14 3 14-3-1 14" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>}
    {kind === 'flask' && <g className="art-wiggle">
      <path d="M153 31h57m-47 1v47l-49 64a15 15 0 0 0 12 23h111a15 15 0 0 0 12-23l-49-64V32" fill="#fffdf2" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m141 115-23 32a10 10 0 0 0 8 15h111a10 10 0 0 0 8-15l-23-32q-22 14-41 0t-40 0Z" fill="#c6a9dc" />
      <Eyes x={182} y={139} /><circle cx="174" cy="96" r="5" fill="#c6a9dc" /><circle cx="190" cy="75" r="7" fill="#e1cce8" /><circle cx="175" cy="52" r="4" fill="#c6a9dc" />
      <path d="m112 71-9-9m150 39 13-4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
    {kind === 'chat' && <g className="art-float">
      <path d="M83 47h129a12 12 0 0 1 12 12v60a12 12 0 0 1-12 12h-75l-31 22 4-22H83a12 12 0 0 1-12-12V59a12 12 0 0 1 12-12Z" fill="#c4b1e6" stroke={stroke} strokeWidth="2" />
      <path d="M172 89h102a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12h-7l6 17-28-17h-73a12 12 0 0 1-12-12v-44a12 12 0 0 1 12-12Z" fill="#fff9e8" stroke={stroke} strokeWidth="2" />
      <path d="M97 71h73m-73 14h45" stroke={stroke} strokeWidth="3" strokeLinecap="round" /><Eyes x={224} y={118} /><path d="M215 133q9 6 18 0" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
    {kind === 'target' && <g className="art-wiggle">
      <circle cx="173" cy="103" r="65" fill="#fff4dd" stroke={stroke} strokeWidth="2" /><circle cx="173" cy="103" r="45" fill="#eaa497" stroke={stroke} strokeWidth="2" /><circle cx="173" cy="103" r="24" fill="#fff4dd" stroke={stroke} strokeWidth="2" />
      <path d="m173 103 85-71m-19 13 1-19 23-10-6 22 16 7-20 9Z" fill="#90b99b" stroke={stroke} strokeWidth="2" strokeLinejoin="round" /><path d="m173 103 85-71" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <path d="m91 57 4-12m-12 7 16 2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
    {kind === 'branch' && <g>
      <path d="M119 52v76q0 26 26 26h70m-95-26q0-26 26-26h42q30 0 30-28V52" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <circle cx="119" cy="47" r="24" fill="#b3a5db" stroke={stroke} strokeWidth="2" /><circle cx="219" cy="47" r="24" fill="#f2ca78" stroke={stroke} strokeWidth="2" /><circle cx="234" cy="154" r="24" fill="#8fbaa1" stroke={stroke} strokeWidth="2" />
      <Eyes x={119} y={46} /><Eyes x={219} y={46} /><path d="m225 153 6 6 12-13" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m149 71 15-9m-13-3 9 15" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
    {kind === 'shield' && <g className="art-float">
      <path d="M180 27q38 25 66 23v49q0 45-66 72-66-27-66-72V50q28 2 66-23Z" fill="#c8b3e1" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M180 40q30 20 53 20v38q0 34-53 59-53-25-53-59V60q23 0 53-20Z" stroke="#f8f2ff" strokeWidth="2" />
      <rect x="157" y="83" width="46" height="37" rx="8" fill="#ffdfa1" stroke={stroke} strokeWidth="2" /><path d="M165 83V71a15 15 0 0 1 30 0v12" stroke={stroke} strokeWidth="3" /><circle cx="180" cy="99" r="4" fill={stroke} /><path d="M180 103v5" stroke={stroke} strokeWidth="2" />
    </g>}
    {kind === 'globe' && <g className="art-wiggle">
      <circle cx="180" cy="98" r="63" fill="#a5c9e6" stroke={stroke} strokeWidth="2" /><ellipse cx="180" cy="98" rx="29" ry="63" stroke={stroke} strokeWidth="1.5" /><path d="M118 98h125m-116-32q53 23 106 0m-106 64q53-23 106 0" stroke={stroke} strokeWidth="1.5" />
      <path d="m99 49-20-4 4 25 12-8m169 75 13 6 5-23-23 4" fill="#ffe0a2" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M92 133q-24-62 28-92m148 11q29 56-23 98" stroke={stroke} strokeWidth="2" strokeDasharray="4 5" />
    </g>}
    {kind === 'sliders' && <g className="art-float">
      <rect x="107" y="35" width="147" height="129" rx="17" fill="#fbf4df" stroke={stroke} strokeWidth="2" />
      <path d="M133 68h95m-95 31h95m-95 31h95" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <circle cx="160" cy="68" r="12" fill="#a5c5b2" stroke={stroke} strokeWidth="2" /><circle cx="209" cy="99" r="12" fill="#b8a3d8" stroke={stroke} strokeWidth="2" /><circle cx="177" cy="130" r="12" fill="#edba70" stroke={stroke} strokeWidth="2" />
      <path d="m84 61 4-12m-12 7 16 2m181 73 10 6" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </g>}
  </svg>
}
