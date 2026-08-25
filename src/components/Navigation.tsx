'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Research', href: '#research' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0);

      const sectionIds = ['home', 'projects', 'experience', 'research', 'skills', 'achievements', 'contact'];
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 220) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll progress hairline */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] scroll-progress-track pointer-events-none">
        <div
          className="h-full accent-gradient transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Fixed Navbar Container */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between md:justify-center p-4 sm:p-5 pointer-events-auto">
        {/* Desktop View (md+): One centered pill */}
        <div
          className={`hidden md:flex items-center gap-1 bg-[#0b1310]/70 backdrop-blur-md rounded-full pl-3 pr-2 py-2 nav-drop border border-[#f3f0e8]/10 transition-all duration-300 ${
            scrolled ? 'shadow-lg shadow-black/80 bg-[#0b1310]/90' : 'shadow-md shadow-black/30'
          }`}
        >
          {/* Logo SVG - Vedant's Initials Geometric Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2 pr-1 hover:scale-105 transition-transform"
            title="Vedant Sanjay Jadhav"
          >
            <svg className="w-5 h-5 text-[#e8935a] shrink-0 fill-current" viewBox="0 0 256 256">
              <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
            </svg>
            <span className="text-xs font-bold text-[#f3f0e8] tracking-widest font-mono">VJ</span>
          </a>

          {/* Links */}
          <div className="flex items-center gap-1 ml-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-[#e8935a]/15 text-[#f0ad7a] font-semibold'
                      : 'text-[#93a39a] hover:bg-[#f3f0e8]/10 hover:text-[#f3f0e8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="bg-[#f3f0e8] text-[#0b1310] text-xs sm:text-sm font-semibold px-5 py-1.5 rounded-full hover:bg-white ml-1 transition-colors hover:scale-105"
          >
            Connect
          </a>
        </div>

        {/* Mobile View (<md): Logo Pill Left & Hamburger Pill Right */}
        <div className="flex md:hidden items-center justify-between w-full">
          {/* Logo Pill */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="bg-[#0b1310]/70 backdrop-blur-md rounded-full px-3 py-2 flex items-center gap-2 nav-drop border border-[#f3f0e8]/10"
          >
            <svg className="w-5 h-5 text-[#e8935a] fill-current" viewBox="0 0 256 256">
              <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
            </svg>
            <span className="text-xs font-bold text-[#f3f0e8] tracking-widest font-mono">VJ</span>
          </a>

          {/* Menu Toggle Pill */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="bg-[#0b1310]/70 backdrop-blur-md rounded-full p-2.5 text-[#f3f0e8] nav-drop focus:outline-none border border-[#f3f0e8]/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed top-0 left-0 right-0 z-40 pt-20 pb-6 px-5 shadow-2xl bg-[#0b1310]/98 backdrop-blur-xl border-b border-[#f3f0e8]/10 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-left text-[#c9d3ce] font-medium py-3 border-b border-[#f3f0e8]/10 hover:text-[#f3f0e8] transition-colors text-sm"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full mt-4 bg-[#f3f0e8] text-[#0b1310] text-center py-3 rounded-full font-semibold hover:bg-white transition-colors text-sm"
            >
              Connect
            </a>
          </div>
        </div>
      )}
    </>
  );
}
