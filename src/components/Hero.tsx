'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

// ============================================================================
// ASSETS & CONFIGURATION
// Vedant's enhanced high-res photo:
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
  },
  {
    r: 395,
    startDeg: -56,
    endDeg: 60,
    dotDeg: 2,
    value: '35',
    suffix: '%',
    label: 'RAG ACCURACY',
  },
  {
    r: 460,
    startDeg: -14,
    endDeg: 72,
    dotDeg: 44,
    value: '45',
    suffix: '%',
    label: 'LATENCY CUT',
  },
];

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Projects');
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

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Research', href: '#research' },
    { label: 'Skills', href: '#skills' },
    { label: 'Achievements', href: '#achievements' },
  ];

  const handleScrollTo = (href: string, label: string) => {
    setActiveTab(label);
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative min-h-screen bg-white tracking-[-0.02em] font-mono select-none overflow-hidden">
      {/* ==================== NAVBAR ==================== */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between md:justify-center p-4 sm:p-5 pointer-events-auto">
        {/* Desktop View (md+): One centered pill */}
        <div className="hidden md:flex items-center gap-1 bg-black/60 backdrop-blur-md rounded-full pl-3 pr-2 py-2 nav-drop border border-white/10">
          {/* Logo SVG - Vedant's Initials Geometric Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2 pr-1"
          >
            <svg className="w-5 h-5 text-white shrink-0 fill-current" viewBox="0 0 256 256">
              <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
            </svg>
            <span className="text-xs font-bold text-white tracking-widest font-mono">VJ</span>
          </a>

          {/* Links */}
          <div className="flex items-center gap-1 ml-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.label;
              return (
                <button
                  key={link.label}
                  onClick={() => handleScrollTo(link.href, link.label)}
                  className={`text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <button
            onClick={() => handleScrollTo('#contact', 'Contact')}
            className="bg-white text-gray-900 text-xs sm:text-sm font-semibold px-5 py-1.5 rounded-full hover:bg-gray-100 ml-1 transition-colors"
          >
            Connect
          </button>
        </div>

        {/* Mobile View (<md): Logo Pill Left & Hamburger Pill Right */}
        <div className="flex md:hidden items-center justify-between w-full">
          {/* Logo Pill */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-black/60 backdrop-blur-md rounded-full px-3 py-2 flex items-center gap-2 nav-drop border border-white/10"
          >
            <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 256 256">
              <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
            </svg>
            <span className="text-xs font-bold text-white tracking-widest font-mono">VJ</span>
          </a>

          {/* Menu Toggle Pill */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="bg-black/60 backdrop-blur-md rounded-full p-2.5 text-white nav-drop focus:outline-none border border-white/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed top-0 left-0 right-0 z-40 pt-16 pb-6 px-5 shadow-lg bg-white md:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleScrollTo(link.href, link.label)}
                className="text-left text-gray-800 font-medium py-3 border-b border-gray-100 hover:text-black transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleScrollTo('#contact', 'Contact')}
              className="w-full mt-4 bg-gray-900 text-white text-center py-3 rounded-full font-semibold hover:bg-black transition-colors"
            >
              Connect
            </button>
          </div>
        </div>
      )}

      {/* ==================== HERO SECTION ==================== */}
      <section
        ref={containerRef}
        className="relative h-[100dvh] w-full overflow-hidden bg-black"
      >
        {/* Layer 1: Grid Background (z-0) with mouse parallax */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <svg className="w-full h-full opacity-10">
            <pattern
              id="hero-grid-pattern"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
              x={gridPos.x}
              y={gridPos.y}
            >
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#64748b" strokeWidth="0.6" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
          </svg>
        </div>

        {/* Layer 2: Base Image (z-10) - Clear, natural high-res photo */}
        <div
          className="absolute inset-0 z-10 bg-contain bg-no-repeat bg-bottom md:bg-[right_14%_bottom] animate-kenburns pointer-events-none pt-14"
          style={{
            backgroundImage: `url("${BG_IMAGE_1}")`,
            filter: 'brightness(1.02) contrast(1.05)',
          }}
        />

        {/* Layer 3: Cursor Spotlight Reveal Layer (z-30) - Cyber Blue Glow Spotlight */}
        <div
          className="absolute inset-0 z-30 bg-contain bg-no-repeat bg-bottom md:bg-[right_14%_bottom] pointer-events-none pt-14"
          style={{
            backgroundImage: `url("${BG_IMAGE_2}")`,
            filter: 'brightness(1.18) contrast(1.15) drop-shadow(0 0 35px rgba(78, 133, 191, 0.5))',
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
                    <stop offset="0%" stopColor="white" stopOpacity="0" />
                    <stop offset="22%" stopColor="white" stopOpacity="0.5" />
                    <stop offset="55%" stopColor="white" stopOpacity="0.5" />
                    <stop offset="85%" stopColor="white" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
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
                    fill="white"
                    className="arc-dot"
                    style={{ animationDelay: `${dotDelay}s` }}
                  />

                  {/* Ring */}
                  <circle
                    cx={data.dotX}
                    cy={data.dotY}
                    r="7"
                    fill="none"
                    stroke="white"
                    strokeOpacity="0.35"
                    className="arc-ring"
                    style={{ animationDelay: `${ringDelay}s` }}
                  />

                  {/* Number Stat */}
                  <text
                    x={data.dotX + 16}
                    y={data.dotY + 4}
                    fill="white"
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
                    fill="white"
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
              onClick={() => handleScrollTo('#projects', 'Projects')}
              className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-lg shadow-black/30 bg-white text-gray-900 text-xs sm:text-sm font-semibold hover:scale-[1.04] active:scale-95 transition-all duration-200 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>View Projects</span>
                <span>&rarr;</span>
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
            </button>

            <button
              onClick={() => handleScrollTo('#contact', 'Contact')}
              className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-full border border-white/20 bg-black/40 backdrop-blur-md text-white text-xs sm:text-sm font-semibold hover:bg-white/10 hover:border-white/40 hover:scale-[1.04] active:scale-95 transition-all duration-200"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
