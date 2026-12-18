// Isometric line drawing of a finned heatsink, generated from simple geometry.

type Pt = [number, number];
const S = 0.866;

function makeIso(scale: number, ox: number, oy: number) {
  return (x: number, y: number, z: number): Pt => [ox + (x - y) * S * scale, oy + (x + y) * 0.5 * scale - z * scale];
}
const poly = (pts: Pt[]) => pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

type Geometry = { L: number; D: number; h: number; H: number; fins: number; t: number };

function faces(g: Geometry, iso: ReturnType<typeof makeIso>) {
  const { L, D, h, H, fins, t } = g;
  const base = {
    top: [iso(0, 0, h), iso(L, 0, h), iso(L, D, h), iso(0, D, h)],
    front: [iso(0, D, h), iso(L, D, h), iso(L, D, 0), iso(0, D, 0)],
    right: [iso(L, 0, h), iso(L, D, h), iso(L, D, 0), iso(L, 0, 0)],
  };
  const gap = (D - fins * t) / (fins - 1);
  const finFaces = Array.from({ length: fins }, (_, i) => {
    const y0 = i * (t + gap);
    const y1 = y0 + t;
    return {
      side: [iso(0, y1, h), iso(L, y1, h), iso(L, y1, H), iso(0, y1, H)],
      top: [iso(0, y0, H), iso(L, y0, H), iso(L, y1, H), iso(0, y1, H)],
      end: [iso(L, y0, h), iso(L, y1, h), iso(L, y1, H), iso(L, y0, H)],
    };
  });
  return { base, finFaces };
}

export function HeatsinkMini({ className }: { className?: string }) {
  const g = { L: 10, D: 9, h: 1.2, H: 7, fins: 7, t: 0.45 };
  const iso = makeIso(7, 70, 52);
  const { base, finFaces } = faces(g, iso);
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round">
      <polygon points={poly(base.top)} fill="#c9c4f0" />
      {finFaces.map((f, i) => (
        <g key={i}>
          <polygon points={poly(f.side)} fill="#a49ee0" />
          <polygon points={poly(f.end)} fill="#3a3184" />
          <polygon points={poly(f.top)} fill="#e4e1f7" />
        </g>
      ))}
      <polygon points={poly(base.front)} fill="#4e45a3" />
      <polygon points={poly(base.right)} fill="#3a3184" />
    </svg>
  );
}

export function HeatsinkHero({ className }: { className?: string }) {
  const g = { L: 12, D: 11, h: 1.4, H: 8, fins: 9, t: 0.42 };
  const iso = makeIso(17, 215, 150);
  const { base, finFaces } = faces(g, iso);
  const draw = { pathLength: 1, strokeDasharray: 1, className: "animate-draw" } as const;

  // Dimension line along the length (x) at the front-right base edge
  const d1a = iso(0, g.D + 1.6, 0);
  const d1b = iso(g.L, g.D + 1.6, 0);
  // Fin height dimension on the right
  const d2a = iso(g.L + 1.4, 0, g.h);
  const d2b = iso(g.L + 1.4, 0, g.H);

  return (
    <svg viewBox="0 0 520 460" className={className} role="img" aria-label="Line drawing of a finned heatsink">
      <defs>
        <linearGradient id="hs-fin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4e45a3" />
          <stop offset="1" stopColor="#241f57" />
        </linearGradient>
        <linearGradient id="hs-heat" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#a49ee0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#a49ee0" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Rising heat lines */}
      <g stroke="url(#hs-heat)" strokeWidth={2} fill="none" strokeLinecap="round">
        {[0, 1, 2, 3].map((i) => {
          const [x, y] = iso(g.L * 0.5, 1.5 + i * 2.8, g.H + 0.6);
          return (
            <path key={i} d={`M${x} ${y} c -10 -18 10 -30 0 -48 s 10 -30 0 -48`} className="animate-pulse" style={{ animationDelay: `${i * 0.4}s` }} />
          );
        })}
      </g>

      <g stroke="#a49ee0" strokeWidth={1.1} strokeLinejoin="round">
        <polygon points={poly(base.top)} fill="#2f2870" {...draw} />
        {finFaces.map((f, i) => (
          <g key={i}>
            <polygon points={poly(f.side)} fill="url(#hs-fin)" {...draw} />
            <polygon points={poly(f.end)} fill="#18153d" {...draw} />
            <polygon points={poly(f.top)} fill="#7067bd" {...draw} />
          </g>
        ))}
        <polygon points={poly(base.front)} fill="#3a3184" {...draw} />
        <polygon points={poly(base.right)} fill="#241f57" {...draw} />
      </g>

      {/* Dimensions */}
      <g stroke="#ffffff" strokeOpacity={0.5} strokeWidth={1} fill="none">
        <line x1={d1a[0]} y1={d1a[1]} x2={d1b[0]} y2={d1b[1]} strokeDasharray="4 3" />
        <line x1={d2a[0]} y1={d2a[1]} x2={d2b[0]} y2={d2b[1]} strokeDasharray="4 3" />
      </g>
      <g fill="#a49ee0" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="1.5">
        <text x={(d1a[0] + d1b[0]) / 2 - 30} y={(d1a[1] + d1b[1]) / 2 + 22}>
          LENGTH
        </text>
        <text x={d2a[0] + 10} y={(d2a[1] + d2b[1]) / 2}>
          FIN HEIGHT
        </text>
        <text x={36} y={56}>
          FIN PITCH
        </text>
      </g>
    </svg>
  );
}
