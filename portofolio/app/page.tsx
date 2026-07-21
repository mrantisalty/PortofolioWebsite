"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroGlassCubes from '@/components/HeroGlassCubes';
import SectionScrollController from '@/components/SectionScrollController';
import LoadingScreen from '@/components/LoadingScreen';

type PortfolioMode = 'computer' | 'creative';

export default function Home() {
  const [portfolioMode, setPortfolioMode] = useState<PortfolioMode>('computer');
  const [displayMode, setDisplayMode] = useState<PortfolioMode>('computer');
  const [contentVisible, setContentVisible] = useState(true);
  const swapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePortfolioChange = (nextMode: PortfolioMode) => {
    if (nextMode === portfolioMode) {
      return;
    }

    if (swapTimeoutRef.current) {
      clearTimeout(swapTimeoutRef.current);
    }
    if (showTimeoutRef.current) {
      clearTimeout(showTimeoutRef.current);
    }

    setPortfolioMode(nextMode);
    setContentVisible(false);

    swapTimeoutRef.current = setTimeout(() => {
      setDisplayMode(nextMode);

      showTimeoutRef.current = setTimeout(() => {
        setContentVisible(true);
      }, 40);
    }, 170);
  };

  useEffect(() => {
    return () => {
      if (swapTimeoutRef.current) {
        clearTimeout(swapTimeoutRef.current);
      }
      if (showTimeoutRef.current) {
        clearTimeout(showTimeoutRef.current);
      }
    };
  }, []);

  const content = useMemo(() => {
    if (displayMode === 'creative') {
      return {
        heroTitle: 'Creative Portfolio',
        heroSubtitle:
          'Design, motion, storytelling, and experimental digital experiences.',
        aboutTitle: 'About My Creative Work',
        aboutText:
          'I craft visual systems, interactive concepts, and emotion-driven narratives.',
        skillsTitle: 'Creative Skills',
        skillsText:
          'Brand identity, art direction, motion design, visual storytelling, and creative coding.',
        projectsTitle: 'Featured Creative Projects',
        projectsText:
          'A selection of campaigns, visual studies, and immersive creative experiments.',
        contactTitle: 'Let Us Create',
        contactText:
          'Reach out for collaboration, commissions, and creative partnerships.',
      };
    }

    return {
      heroTitle: 'Creative Developer',
      heroSubtitle:
        'Building immersive web experiences with motion, depth, and intent.',
      aboutTitle: 'About Me',
      aboutText: 'Share your background, journey, and stories here.',
      skillsTitle: 'My Skills',
      skillsText:
        'Display your technical toolkit, frameworks, and expert capabilities.',
      projectsTitle: 'Featured Projects',
      projectsText:
        'Showcase cards or links to your favorite development builds.',
      contactTitle: 'Get In Touch',
      contactText: 'Provide a contact form, email address, or social links.',
    };
  }, [displayMode]);

  return (
    <main className="bg-[#1f2126] text-white min-h-screen">
      <LoadingScreen />
      <SectionScrollController />
      {/* Navbar Fixed at Top */}
      <Navbar
        portfolioMode={portfolioMode}
        onPortfolioChange={handlePortfolioChange}
      />

      {/* Page Content Sections */}
      <div className="pt-12"> {/* Padding to prevent navbar from overlapping content */}
        
        {/* Home Section */}
        <section
          id="home"
          className="snap-section hero-shell border-b border-neutral-700"
        >
          <HeroGlassCubes />

          <div className={`hero-fg-wrap portfolio-copy ${contentVisible ? 'portfolio-copy-enter' : 'portfolio-copy-exit'}`}>
            <h1 className="hero-fg-title">{content.heroTitle}</h1>
            <p className="hero-fg-subtitle">
              {content.heroSubtitle}
            </p>
          </div>
        </section>

        {/* About Me Section */}
        <section 
          id="about" 
          className="snap-section h-screen flex flex-col items-center justify-center bg-[#1f2126] border-b border-neutral-800"
        >
          <div className={`portfolio-copy text-center ${contentVisible ? 'portfolio-copy-enter' : 'portfolio-copy-exit'}`}>
            <h2 className="text-4xl font-bold mb-4">{content.aboutTitle}</h2>
            <p className="text-gray-400">{content.aboutText}</p>
          </div>
        </section>

        {/* Skills Section */}
        <section 
          id="skills" 
          className="snap-section h-screen flex flex-col items-center justify-center bg-[#252933] border-b border-neutral-800"
        >
          <div className={`portfolio-copy text-center ${contentVisible ? 'portfolio-copy-enter' : 'portfolio-copy-exit'}`}>
            <h2 className="text-4xl font-bold mb-4">{content.skillsTitle}</h2>
            <p className="text-gray-400">{content.skillsText}</p>
          </div>
        </section>

        {/* Projects Section */}
        <section 
          id="projects" 
          className="snap-section h-screen flex flex-col items-center justify-center bg-[#1f2126] border-b border-neutral-800"
        >
          <div className={`portfolio-copy text-center ${contentVisible ? 'portfolio-copy-enter' : 'portfolio-copy-exit'}`}>
            <h2 className="text-4xl font-bold mb-4">{content.projectsTitle}</h2>
            <p className="text-gray-400">{content.projectsText}</p>
          </div>
        </section>

        {/* Contact Section */}
        <section 
          id="contact" 
          className="snap-section h-screen flex flex-col items-center justify-center bg-[#252933]"
        >
          <div className={`portfolio-copy text-center ${contentVisible ? 'portfolio-copy-enter' : 'portfolio-copy-exit'}`}>
            <h2 className="text-4xl font-bold mb-4">{content.contactTitle}</h2>
            <p className="text-gray-400 mb-2">{content.contactText}</p>
            <p className="text-sm text-[#FF6B00]">Bottom of the Page</p>
          </div>
        </section>

      </div>
    </main>
  );
}