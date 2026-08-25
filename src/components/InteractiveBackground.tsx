'use client';

import React, { useEffect, useState } from 'react';

export default function InteractiveBackground() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-[#060810] overflow-hidden pointer-events-none select-none">
      {/* Dynamic Cyber Mesh Gradients */}
      <div className="absolute top-[-10%] left-[15%] w-[700px] h-[700px] bg-gradient-to-br from-indigo-600/15 via-cyan-500/10 to-transparent rounded-full blur-[160px] animate-pulse" />
      <div className="absolute top-[35%] right-[-5%] w-[650px] h-[650px] bg-gradient-to-tl from-purple-600/15 via-blue-600/10 to-transparent rounded-full blur-[160px]" />
      <div className="absolute bottom-[-10%] left-[20%] w-[800px] h-[800px] bg-gradient-to-tr from-cyan-600/12 via-indigo-900/15 to-transparent rounded-full blur-[180px]" />

      {/* Subtle Grid Lines Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #64748b 1px, transparent 1px), linear-gradient(to bottom, #64748b 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Interactive Cursor Glow */}
      {isClient && (
        <div
          className="absolute w-[550px] h-[550px] bg-gradient-to-r from-cyan-500/8 to-indigo-500/8 rounded-full blur-[120px] transition-transform duration-300 ease-out"
          style={{
            transform: `translate(calc(${mousePos.x * 100}vw - 275px), calc(${mousePos.y * 100}vh - 275px))`,
          }}
        />
      )}
    </div>
  );
}
