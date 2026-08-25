'use client';

import React, { useState, useEffect, useRef } from 'react';

// ============================================================================
// ASSETS & CONFIGURATION
// Vedant's cropped, upscaled photo — tightly framed to the subject so the
// figure fills the hero without leaving dead space around it.
// ============================================================================
export const BG_IMAGE_1 = '/vedant_photo.png';
export const BG_IMAGE_2 = '/vedant_photo.png';

// Arc Stats Data calculation helper
function calcArcData(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
  dotDeg: number
) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const startRad = toRad(startDeg);
  const endRad = toRad(endDeg);
  const dotRad = toRad(dotDeg);

  const x1 = cx + r * Math.cos(startRad);
  const y1 = cy + r * Math.sin(startRad);
  const x2 = cx + r * Math.cos(endRad);
  const y2 = cy + r * Math.sin(endRad);

  const dotX = cx + r * Math.cos(dotRad);
  const dotY = cy + r * Math.sin(dotRad);

  const angleDiff = Math.abs(endDeg - startDeg);
  const arcLength = r * angleDiff * (Math.PI / 180);

  return { x1, y1, x2, y2, dotX, dotY, arcLength };
}

const ARC_CONFIGS = [
  {
    r: 330,
    startDeg: 16,
    endDeg: 92,
    dotDeg: 46,
    value: '50M',
    suffix: '+',
    label: 'PARAMS TRAINED',
    color: '#f0ad7a',
  },
  {
    r: 395,
    startDeg: -56,
    endDeg: 60,
    dotDeg: 2,
    value: '35',
    suffix: '%',
    label: 'RAG ACCURACY',
    color: '#8fd6be',
  },
  {
    r: 460,
    startDeg: -14,
    endDeg: 72,
    dotDeg: 44,
    value: '45',
    suffix: '%',
    label: 'LATENCY CUT',
    color: '#d9b26b',
  },
];

export default function Hero() {
  const [maskUrl, setMaskUrl] = useState<string>('');
  const [gridPos, setGridPos] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Mouse & Animation refs
  const mousePos = useRef({ x: 9999, y: 9999, normX: 0.5, normY: 0.5 });
  const smoothedCursor = useRef({ x: 9999, y: 9999 });
  const currentGridPos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Create canvas element for radial gradient mask
    const canvas = document.createElement('canvas');
    canvasRef.current = canvas;

    const updateDimensions = () => {
      if (containerRef.current && canvasRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = rect.width;
        canvasRef.current.height = rect.height;
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const normX = x / rect.width;
      const normY = y / rect.height;

      mousePos.current = { x, y, normX, normY };
    };

    const handleMouseLeave = () => {
      mousePos.current = { x: 9999, y: 9999, normX: 0.5, normY: 0.5 };
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    const loop = () => {
      // 1. Grid Parallax calculation
      const targetGridX = (mousePos.current.normX - 0.5) * 16;
      const targetGridY = (mousePos.current.normY - 0.5) * 16;
      currentGridPos.current.x += (targetGridX - currentGridPos.current.x) * 0.06;
      currentGridPos.current.y += (targetGridY - currentGridPos.current.y) * 0.06;
      setGridPos({ x: currentGridPos.current.x, y: currentGridPos.current.y });

      // 2. Cursor smoothing for spotlight reveal canvas
      smoothedCursor.current.x += (mousePos.current.x - smoothedCursor.current.x) * 0.1;
      smoothedCursor.current.y += (mousePos.current.y - smoothedCursor.current.y) * 0.1;

      // Draw mask canvas
      if (canvasRef.current && canvasRef.current.width > 0 && canvasRef.current.height > 0) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

          const cx = smoothedCursor.current.x;
          const cy = smoothedCursor.current.y;
          const r = 260;

          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
          grad.addColorStop(0.0, 'rgba(0, 0, 0, 1)');
          grad.addColorStop(0.4, 'rgba(0, 0, 0, 1)');
          grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.75)');
          grad.addColorStop(0.75, 'rgba(0, 0, 0, 0.4)');
          grad.addColorStop(0.88, 'rgba(0, 0, 0, 0.12)');
          grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();

          setMaskUrl(canvasRef.current.toDataURL());
        }
      }

      rafId.current = requestAnimationFrame(loop);
    };

    rafId.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', updateDimensions);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handleScrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative min-h-screen bg-[#0b1310] tracking-[-0.02em] font-mono select-none overflow-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section
        ref={containerRef}
        className="relative h-[100dvh] w-full overflow-hidden bg-[#0b1310]"
      >
        {/* Layer 0: Ambient copper/teal glow so the negative space reads as designed, not empty */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[5%] w-[600px] h-[600px] bg-[#e8935a]/10 rounded-full blur-[160px]" />
          <div className="absolute bottom-[-15%] right-[10%] w-[560px] h-[560px] bg-[#63bfa3]/12 rounded-full blur-[150px]" />
        </div>

        {/* Layer 1: Grid Background (z-0) with mouse parallax */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <svg className="w-full h-full opacity-[0.08]">
            <pattern
              id="hero-grid-pattern"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
              x={gridPos.x}
              y={gridPos.y}
            >
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#93a39a" strokeWidth="0.6" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
          </svg>
        </div>

        {/* Layer 2: Base Image (z-10) — cropped tight to the subject, sized to fill the
            frame vertically so no dead/black margin shows around the figure. */}
        <div
          className="absolute inset-0 z-10 bg-no-repeat bg-bottom md:bg-[right_8%_bottom] animate-kenburns pointer-events-none pt-16"
          style={{
            backgroundImage: `url("${BG_IMAGE_1}")`,
            backgroundSize: 'auto 108%',
            filter: 'brightness(1.05) contrast(1.08)',
          }}
        />

        {/* Layer 2b: Vignette to melt the photo's edges into the page background */}
        <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-[#0b1310] via-transparent to-transparent" />
        <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-[#0b1310]/70 via-transparent to-transparent" />

        {/* Layer 3: Cursor Spotlight Reveal Layer (z-30) — copper glow spotlight */}
        <div
          className="absolute inset-0 z-30 bg-no-repeat bg-bottom md:bg-[right_8%_bottom] pointer-events-none pt-16"
          style={{
            backgroundImage: `url("${BG_IMAGE_2}")`,
            backgroundSize: 'auto 108%',
            filter: 'brightness(1.22) contrast(1.15) drop-shadow(0 0 40px rgba(232, 147, 90, 0.55))',
            maskImage: maskUrl ? `url(${maskUrl})` : 'none',
            WebkitMaskImage: maskUrl ? `url(${maskUrl})` : 'none',
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%',
          }}
        />

        {/* Layer 4: Stats on a Fading Circular Arc (z-50, hidden below sm) */}
        <div className="absolute inset-y-0 right-0 pointer-events-none hidden sm:block h-full w-auto z-50">
          <svg
            viewBox="0 0 380 700"
            preserveAspectRatio="xMaxYMid meet"
            className="h-full w-auto"
          >
            <defs>
              {ARC_CONFIGS.map((config, index) => {
                const data = calcArcData(-110, 300, config.r, config.startDeg, config.endDeg, config.dotDeg);
                return (
                  <linearGradient
                    key={`arc-grad-${index}`}
                    id={`arc-grad-${index}`}
                    gradientUnits="userSpaceOnUse"
                    x1={data.x1}
                    y1={data.y1}
                    x2={data.x2}
                    y2={data.y2}
                  >
                    <stop offset="0%" stopColor={config.color} stopOpacity="0" />
                    <stop offset="22%" stopColor={config.color} stopOpacity="0.6" />
                    <stop offset="55%" stopColor={config.color} stopOpacity="0.6" />
                    <stop offset="85%" stopColor={config.color} stopOpacity="0.15" />
                    <stop offset="100%" stopColor={config.color} stopOpacity="0" />
                  </linearGradient>
                );
              })}
            </defs>

            {ARC_CONFIGS.map((config, index) => {
              const data = calcArcData(-110, 300, config.r, config.startDeg, config.endDeg, config.dotDeg);

              const lineDelay = 0.4 + index * 0.22;
              const dotDelay = lineDelay + 0.9;
              const ringDelay = dotDelay + 0.3;
              const numDelay = dotDelay + 0.15;
              const labelDelay = dotDelay + 0.3;

              return (
                <g key={`arc-group-${index}`}>
                  {/* Arc Path */}
                  <path
                    d={`M ${data.x1} ${data.y1} A ${config.r} ${config.r} 0 0 1 ${data.x2} ${data.y2}`}
                    fill="none"
                    stroke={`url(#arc-grad-${index})`}
                    strokeWidth="1.1"
                    className="arc-line"
                    style={{
                      '--len': data.arcLength,
                      animationDelay: `${lineDelay}s`,
                    } as React.CSSProperties}
                  />

                  {/* Dot */}
                  <circle
                    cx={data.dotX}
                    cy={data.dotY}
                    r="3.4"
                    fill={config.color}
                    className="arc-dot"
                    style={{ animationDelay: `${dotDelay}s` }}
                  />

                  {/* Ring */}
                  <circle
                    cx={data.dotX}
                    cy={data.dotY}
                    r="7"
                    fill="none"
                    stroke={config.color}
                    strokeOpacity="0.4"
                    className="arc-ring"
                    style={{ animationDelay: `${ringDelay}s` }}
                  />

                  {/* Number Stat */}
                  <text
                    x={data.dotX + 16}
                    y={data.dotY + 4}
                    fill="#f3f0e8"
                    fontSize="32"
                    fontWeight="bold"
                    className="arc-text"
                    style={{ animationDelay: `${numDelay}s` }}
                  >
                    {config.value}
                    <tspan dy="-10" fontSize="19" letterSpacing="1px">
                      {config.suffix}
                    </tspan>
                  </text>

                  {/* Uppercase Label */}
                  <text
                    x={data.dotX + 18}
                    y={data.dotY + 22}
                    fill="#f3f0e8"
                    fillOpacity="0.8"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="2px"
                    className="arc-text"
                    style={{ animationDelay: `${labelDelay}s` }}
                  >
                    {config.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Layer 5: Hero Text Block (z-50) tailored for Vedant Sanjay Jadhav */}
        <div className="absolute bottom-10 sm:bottom-14 md:bottom-20 left-5 sm:left-8 md:left-12 max-w-[320px] sm:max-w-xl z-50 pointer-events-auto">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.15em] text-white/90 hero-rise mb-3 uppercase"
            style={{ animationDelay: '0.15s' }}
          >
            <span className="w-2 h-2 rounded-full accent-gradient animate-pulse" />
            AI Engineer &amp; LLM Researcher &bull; Pune, India
          </div>

          {/* H1 */}
          <h1
            className="text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.06em] text-white font-bold hero-rise mb-4"
            style={{ animationDelay: '0.3s' }}
          >
            Vedant Sanjay Jadhav
          </h1>

          {/* Subtitle / Paragraph */}
          <p
            className="text-xs sm:text-base text-white/85 leading-relaxed hero-rise mb-6 max-w-lg"
            style={{ animationDelay: '0.5s' }}
          >
            Specializing in Mamba-2 &amp; Transformer LLMs, Agentic AI Workflows, Multilingual SLMs, and Production RAG &amp; MLOps.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap items-center gap-3 hero-rise"
            style={{ animationDelay: '0.7s' }}
          >
            <button
              onClick={() => handleScrollTo('#projects')}
              className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-lg shadow-black/30 bg-[#f3f0e8] text-[#0b1310] text-xs sm:text-sm font-semibold hover:scale-[1.04] active:scale-95 transition-all duration-200 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>View Projects</span>
                <span>&rarr;</span>
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#e8935a]/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
            </button>

            <button
              onClick={() => handleScrollTo('#contact')}
              className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-full border border-white/20 bg-black/40 backdrop-blur-md text-white text-xs sm:text-sm font-semibold hover:bg-white/10 hover:border-[#e8935a]/50 hover:scale-[1.04] active:scale-95 transition-all duration-200"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
