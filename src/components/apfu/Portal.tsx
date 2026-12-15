import companions from "@/assets/portal-companions.svg";

/** Digital gateway visual: concentric rotating rings, glowing core, data nodes. Pure CSS/SVG. */
const f = (n: number) => Math.round(n * 100) / 100;

export function Portal() {
  const nodes = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden="true">
      {/* outer glow */}
      <div className="absolute inset-[8%] rounded-full bg-electric/25 blur-3xl animate-pulse-glow" />
      <div className="absolute inset-[22%] rounded-full bg-cyan/20 blur-2xl" />

      {/* outer dashed ring */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <linearGradient id="ring-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--cyan)" />
            <stop offset="60%" stopColor="var(--electric)" />
            <stop offset="100%" stopColor="var(--violet)" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ring-a)" strokeWidth="1" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="172" fill="none" stroke="var(--cyan)" strokeOpacity="0.35" strokeWidth="1" />
        {nodes.map((i) => {
          const a = (i / nodes.length) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={f(200 + Math.cos(a) * 172)}
              cy={f(200 + Math.sin(a) * 172)}
              r={i % 3 === 0 ? 4 : 2}
              fill={i % 3 === 0 ? "var(--cyan)" : "var(--electric)"}
            />
          );
        })}
      </svg>

      {/* mid ring with arcs */}
      <svg viewBox="0 0 400 400" className="absolute inset-[10%] h-[80%] w-[80%] animate-spin-rev">
        <circle cx="200" cy="200" r="180" fill="none" stroke="var(--electric)" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="120 1011"
        />
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="var(--violet)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="60 1071"
          strokeDashoffset="-560"
        />
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i / 36) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={f(200 + Math.cos(a) * 158)}
              y1={f(200 + Math.sin(a) * 158)}
              x2={f(200 + Math.cos(a) * (i % 3 === 0 ? 146 : 152))}
              y2={f(200 + Math.sin(a) * (i % 3 === 0 ? 146 : 152))}
              stroke="var(--cyan)"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      {/* inner hex gate */}
      <svg viewBox="0 0 400 400" className="absolute inset-[24%] h-[52%] w-[52%] animate-spin-mid">
        <polygon
          points="200,20 356,110 356,290 200,380 44,290 44,110"
          fill="none"
          stroke="var(--cyan)"
          strokeOpacity="0.7"
          strokeWidth="2"
        />
        <polygon
          points="200,60 321,130 321,270 200,340 79,270 79,130"
          fill="none"
          stroke="var(--electric)"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
      </svg>

      {/* core */}
      <div className="absolute inset-[33%] overflow-hidden rounded-full border border-cyan/50 bg-deep shadow-glow-strong">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--cyan) 80%, transparent) 0%, color-mix(in oklab, var(--electric) 55%, transparent) 30%, color-mix(in oklab, var(--violet) 25%, transparent) 55%, transparent 72%)",
          }}
        />
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-cyan/25 to-transparent animate-scan" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-sm font-bold tracking-[0.35em] text-foreground/90 sm:text-base">AI</span>
        </div>
      </div>

      <img
        src={companions}
        alt=""
        className="pointer-events-none absolute inset-0 size-full select-none"
      />

      {/* floating chips */}
      <div className="absolute left-[2%] top-[18%] glass rounded-xl px-3 py-2 text-xs animate-float">
        <span className="text-cyan">●</span> Neural Network
      </div>
      <div
        className="absolute bottom-[16%] right-[0%] glass rounded-xl px-3 py-2 text-xs animate-float"
        style={{ animationDelay: "-3s" }}
      >
        <span className="text-violet">●</span> Digital Transformation
      </div>
      <div
        className="absolute right-[6%] top-[8%] glass rounded-xl px-3 py-2 text-xs animate-float"
        style={{ animationDelay: "-1.5s" }}
      >
        <span className="text-electric">●</span> Data
      </div>
    </div>
  );
}
