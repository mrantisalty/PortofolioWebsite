"use client";

import React, { useEffect, useRef, useState } from 'react';

type PortfolioMode = 'computer' | 'creative';

type NavbarProps = {
  portfolioMode: PortfolioMode;
  onPortfolioChange: (mode: PortfolioMode) => void;
};

export default function Navbar({
  portfolioMode,
  onPortfolioChange,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current) {
        return;
      }

      if (!wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Me', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const activeLabel = portfolioMode === 'computer' ? 'COMPUTER' : 'CREATIVE';

  return (
    /* We use our new theme colors for the nav background and text */
    <nav className="fixed top-0 left-0 w-full bg-background-deep/95 text-nightmare-crimson z-50 px-8 py-2 flex items-center justify-between shadow-md border-b border-nightmare-muted backdrop-blur-sm">
      
      {/* Portfolio Mode Dropdown */}
      <div className="relative" ref={wrapperRef}>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="text-3xl font-bold tracking-wider text-white transition-colors duration-200 hover:text-nightmare-fire"
          aria-haspopup="menu"
          aria-expanded={open}
        >
          {activeLabel}
        </button>

        <div
          className={`absolute left-0 top-full mt-2 w-72 rounded-xl border border-white/10 bg-black/55 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-220 ease-out ${
            open
              ? 'translate-y-0 opacity-100 visible pointer-events-auto'
              : '-translate-y-2 opacity-0 invisible pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onPortfolioChange('computer');
              setOpen(false);
            }}
            className={`block w-full text-left rounded-md px-3 py-2 text-sm tracking-[0.06em] transition-colors duration-150 ${
              portfolioMode === 'computer'
                ? 'bg-white/10 text-white'
                : 'text-nightmare-crimson hover:bg-white/5 hover:text-white'
            }`}
          >
            COMPUTER PORTOFOLIO
          </button>

          <button
            type="button"
            onClick={() => {
              onPortfolioChange('creative');
              setOpen(false);
            }}
            className={`mt-1 block w-full text-left rounded-md px-3 py-2 text-sm tracking-[0.06em] transition-colors duration-150 ${
              portfolioMode === 'creative'
                ? 'bg-white/10 text-white'
                : 'text-nightmare-crimson hover:bg-white/5 hover:text-white'
            }`}
          >
            CREATIVE PORTOFOLIO
          </button>
        </div>
      </div>

      {/* Navigation Links & Button */}
      <div className="flex items-center gap-8">
        <ul className="flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <li key={item.name}>
              <a 
                href={item.href} 
                /* Text color is now nightmare-crimson (defined in globals.css) */
                /* Hover state makes it slightly brighter fire red */
                className="transition-colors duration-200 hover:text-nightmare-fire"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Download CV Button - Using the vivid Nightmare Fire color */}
        <button 
          onClick={() => alert('CV download placeholder triggered!')}
          /* We swap the old orange for our new fire red */
          className="bg-nightmare-fire hover:bg-nightmare-crimson text-white font-medium text-sm px-5 py-2.5 rounded-md transition-colors duration-200 shadow-lg"
        >
          Download CV
        </button>
      </div>
    </nav>
  );
}