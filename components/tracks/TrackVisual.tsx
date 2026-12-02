import type { TrackVisual as Kind } from "@/data/tracks";

/**
 * Small animated SVG motif per track. Colour comes from `currentColor`
 * so the parent sets the accent with `style={{ color }}`.
 */
export default function TrackVisual({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg
      viewBox="0 0 240 160"
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {VISUALS[kind]}
    </svg>
  );
}

const dim = { strokeOpacity: 0.25 };

const VISUALS: Record<Kind, React.ReactNode> = {
  // Classical vs. quantum decision boundary
  qai: (
    <g strokeWidth="1.5">
      {[
        [40, 40], [62, 58], [50, 92], [84, 34], [96, 74], [72, 118],
        [150, 52], [178, 40], [196, 86], [164, 112], [204, 124], [138, 96],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={i < 6 ? "currentColor" : "none"}>
          <animate attributeName="r" values="4;6;4" dur={`${2 + (i % 4) * 0.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <path d="M120 10 L120 150" {...dim} strokeDasharray="4 4" />
      <path strokeWidth="2.5" strokeLinecap="round">
        <animate
          attributeName="d"
          dur="5s"
          repeatCount="indefinite"
          values="M120 10 C120 60 120 100 120 150;M110 10 C40 70 200 90 128 150;M120 10 C120 60 120 100 120 150"
        />
      </path>
    </g>
  ),

  // Alice → Bob teleportation with a Bell pair
  comm: (
    <g strokeWidth="1.5">
      <circle cx="30" cy="80" r="16" />
      <circle cx="210" cy="80" r="16" />
      <text x="30" y="84" fontSize="11" textAnchor="middle" fill="currentColor" stroke="none">A</text>
      <text x="210" y="84" fontSize="11" textAnchor="middle" fill="currentColor" stroke="none">B</text>
      <path d="M46 70 Q120 10 194 70" strokeDasharray="5 5">
        <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
      </path>
      <path d="M46 90 L194 90" {...dim} />
      <circle r="5" fill="currentColor" stroke="none">
        <animateMotion dur="3s" repeatCount="indefinite" path="M46 70 Q120 10 194 70" />
      </circle>
      {[0, 1].map((b) => (
        <rect key={b} width="10" height="10" y="85" fill="currentColor" stroke="none" opacity="0.6">
          <animate attributeName="x" from="46" to="184" dur="3s" begin={`${b * 0.4}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <circle cx="120" cy="130" r="6" />
      <path d="M120 124 L60 96 M120 124 L180 96" {...dim} />
    </g>
  ),

  // BB84 polarisation bases
  crypto: (
    <g strokeWidth="2" strokeLinecap="round">
      {["+", "×", "+", "×", "×", "+"].map((b, i) => {
        const x = 30 + i * 36;
        return (
          <g key={i} transform={`translate(${x} 80)`}>
            <g>
              {b === "+" ? (
                <path d="M0 -14 L0 14 M-14 0 L14 0" />
              ) : (
                <path d="M-10 -10 L10 10 M-10 10 L10 -10" />
              )}
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0;0;90;90;0"
                dur="4s"
                begin={`${i * 0.3}s`}
                repeatCount="indefinite"
              />
            </g>
            <circle r="20" {...dim} />
          </g>
        );
      })}
      <path d="M10 130 L230 130" {...dim} />
      <circle r="4" cy="130" fill="currentColor" stroke="none">
        <animate attributeName="cx" from="10" to="230" dur="2.5s" repeatCount="indefinite" />
      </circle>
    </g>
  ),

  // Lattice with shortest vector + noise
  pqc: (
    <g strokeWidth="1.5">
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 7 }).map((__, c) => (
          <circle key={`${r}-${c}`} cx={24 + c * 32 + r * 8} cy={20 + r * 30} r="2.5" fill="currentColor" stroke="none" opacity="0.45" />
        )),
      )}
      <path d="M112 80 L152 110" strokeWidth="2.5" strokeLinecap="round">
        <animate attributeName="d" dur="4s" repeatCount="indefinite"
          values="M112 80 L152 110;M112 80 L144 50;M112 80 L80 110;M112 80 L152 110" />
      </path>
      <circle cx="112" cy="80" r="30" strokeDasharray="3 5">
        <animate attributeName="r" values="18;34;18" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.8;0.2;0.8" dur="3s" repeatCount="indefinite" />
      </circle>
    </g>
  ),

  // CPU ↔ QPU loop
  hybrid: (
    <g strokeWidth="1.5">
      <rect x="14" y="54" width="70" height="52" rx="8" />
      <rect x="156" y="54" width="70" height="52" rx="8" />
      <text x="49" y="84" fontSize="12" textAnchor="middle" fill="currentColor" stroke="none">CPU</text>
      <text x="191" y="84" fontSize="12" textAnchor="middle" fill="currentColor" stroke="none">QPU</text>
      <path id="hy-top" d="M84 66 C110 20 130 20 156 66" />
      <path d="M156 94 C130 140 110 140 84 94" />
      <circle r="4.5" fill="currentColor" stroke="none">
        <animateMotion dur="3.2s" repeatCount="indefinite" path="M84 66 C110 20 130 20 156 66 L156 94 C130 140 110 140 84 94 Z" />
      </circle>
      <text x="120" y="22" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" opacity="0.7">γ, β</text>
      <text x="120" y="152" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" opacity="0.7">shots</text>
    </g>
  ),

  // Bit grid flicker
  qrng: (
    <g stroke="none">
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 14 }).map((__, c) => {
          const seed = (r * 31 + c * 17) % 7;
          return (
            <rect key={`${r}-${c}`} x={22 + c * 14} y={20 + r * 15} width="10" height="10" rx="2" fill="currentColor">
              <animate
                attributeName="opacity"
                values="0.1;0.9;0.2;0.7;0.1"
                dur={`${1.4 + seed * 0.35}s`}
                begin={`${seed * 0.2}s`}
                repeatCount="indefinite"
              />
            </rect>
          );
        }),
      )}
    </g>
  ),

  // Circuit wires and gates
  circuits: (
    <g strokeWidth="1.5">
      {[40, 80, 120].map((y) => (
        <path key={y} d={`M14 ${y} L226 ${y}`} {...dim} />
      ))}
      {[
        { x: 40, y: 40, l: "H" },
        { x: 120, y: 80, l: "X" },
        { x: 170, y: 120, l: "Rz" },
      ].map((g) => (
        <g key={g.l}>
          <rect x={g.x - 13} y={g.y - 13} width="26" height="26" rx="5" fill="#05060f" />
          <text x={g.x} y={g.y + 4} fontSize="11" textAnchor="middle" fill="currentColor" stroke="none">{g.l}</text>
        </g>
      ))}
      <path d="M80 40 L80 80" />
      <circle cx="80" cy="40" r="4" fill="currentColor" />
      <circle cx="80" cy="80" r="9" />
      <path d="M80 71 L80 89 M71 80 L89 80" />
      <rect x="10" y="26" width="4" height="108" fill="currentColor" stroke="none" opacity="0.6">
        <animate attributeName="x" from="10" to="226" dur="3s" repeatCount="indefinite" />
      </rect>
    </g>
  ),

  // Agent loop
  agentic: (
    <g strokeWidth="1.5">
      <circle cx="120" cy="80" r="52" {...dim} />
      {["Plan", "Gen", "Sim", "Analyze", "Refine"].map((label, i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        const x = 120 + Math.cos(a) * 52;
        const y = 80 + Math.sin(a) * 52;
        return (
          <g key={label}>
            <circle cx={x} cy={y} r="14" fill="#05060f">
              <animate attributeName="stroke-width" values="1.5;3.5;1.5" dur="5s" begin={`${i}s`} repeatCount="indefinite" />
            </circle>
            <text x={x} y={y + 3} fontSize="7.5" textAnchor="middle" fill="currentColor" stroke="none">{label}</text>
          </g>
        );
      })}
      <circle r="4" fill="currentColor" stroke="none">
        <animateMotion dur="5s" repeatCount="indefinite" path="M120 28 A52 52 0 1 1 119.9 28" />
      </circle>
    </g>
  ),
};
