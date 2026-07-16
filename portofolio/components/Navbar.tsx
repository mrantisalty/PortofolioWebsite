"use client";

import React from 'react';

export default function Navbar() {
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Me', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    /* We use our new theme colors for the nav background and text */
    <nav className="fixed top-0 left-0 w-full bg-background-deep text-nightmare-crimson z-50 px-8 py-4 flex items-center justify-between shadow-md border-b border-nightmare-muted">
      
      {/* Portfolio Logo / Name - Looks good in default white for clean contrast */}
      <div className="text-xl font-bold tracking-wider text-white">
        PORTFOLIO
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