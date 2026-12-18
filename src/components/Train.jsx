const ENGINE_W = 170;
const COACH_W = 190;
const GAP = 12;
const WHEEL_Y = 128;

function Wheel({ cx }) {
  return (
    <g className="wheel">
      <circle cx={cx} cy={WHEEL_Y} r="12" />
      <line x1={cx - 10} y1={WHEEL_Y} x2={cx + 10} y2={WHEEL_Y} />
    </g>
  );
}

function Engine() {
  return (
    <g>
      <path d="M118 34 L136 10 L154 34 M122 8 H150" className="panto" />
      <path d="M0 120 V72 L34 34 H170 V120 Z" className="engine" />
      <path d="M9 70 L36 44 H64 V70 Z" className="win" />
      <rect x="84" y="48" width="24" height="22" rx="4" className="win" />
      <rect x="124" y="48" width="24" height="22" rx="4" className="win" />
      <rect x="0" y="86" width={ENGINE_W} height="6" className="stripe" />
      <circle cx="13" cy="104" r="6" className="headlight" />
      <text x="110" y="112" className="coach-label" fill="#ffffff">GDGC</text>
      {[40, 70, 110, 140].map((cx) => <Wheel key={cx} cx={cx} />)}
    </g>
  );
}

function Coach({ x, label, color, ink }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-GAP} y="96" width={GAP} height="6" className="coupler" />
      <rect x="0" y="40" width={COACH_W} height="80" rx="10" fill={color} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={18 + i * 34} y="52" width="24" height="22" rx="4" className="win" />
      ))}
      <rect x="0" y="84" width={COACH_W} height="5" className="stripe" />
      <text x={COACH_W / 2} y="112" className="coach-label" fill={ink}>{label}</text>
      {[28, 58, COACH_W - 58, COACH_W - 28].map((cx) => <Wheel key={cx} cx={cx} />)}
    </g>
  );
}

export default function Train({ coaches }) {
  const width = ENGINE_W + coaches.length * (COACH_W + GAP);

  return (
    <svg className="train" viewBox={`0 0 ${width} 142`} role="img" aria-label="A GDGC train pulling one coach for each domain">
      <Engine />
      {coaches.map((c, i) => (
        <Coach key={c.id} x={ENGINE_W + GAP + i * (COACH_W + GAP)} label={c.short} color={c.color} ink={c.ink} />
      ))}
    </svg>
  );
}

export function MiniTrain() {
  return (
    <svg className="mini-train" viewBox="0 0 44 18" aria-hidden="true">
      <rect x="0" y="3" width="18" height="11" rx="2" fill="currentColor" opacity="0.6" />
      <path d="M21 14 V3 H36 L44 9 V14 Z" fill="currentColor" />
      <circle cx="6" cy="16" r="2" fill="currentColor" />
      <circle cx="14" cy="16" r="2" fill="currentColor" />
      <circle cx="27" cy="16" r="2" fill="currentColor" />
      <circle cx="37" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}
