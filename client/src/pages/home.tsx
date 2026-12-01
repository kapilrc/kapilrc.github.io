import { useCallback, useRef, useState } from 'react';
import type React from 'react';
import CommandPalette from '@/components/command-palette';
import SiteFooter from '@/components/layout/site-footer';
import SiteHeader from '@/components/layout/site-header';
import SkipLink from '@/components/layout/skip-link';
import CaseStudies from '@/components/sections/case-studies';
import Contact from '@/components/sections/contact';
import Credentials from '@/components/sections/credentials';
import Experience from '@/components/sections/experience';
import Hero from '@/components/sections/hero';
import Pillars from '@/components/sections/pillars';
import Toolbox from '@/components/sections/toolbox';
import { NAV_SECTIONS } from '@/data';
import { useActiveSection } from '@/hooks/use-active-section';

const SECTION_IDS = NAV_SECTIONS.map((section) => section.id);

export default function Home(): React.JSX.Element {
  const [commandOpen, setCommandOpen] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  const openCommandPalette = useCallback((trigger?: HTMLElement | null) => {
    if (trigger) {
      returnFocusRef.current = trigger;
    } else if (
      typeof document !== 'undefined' &&
      document.activeElement instanceof HTMLElement
    ) {
      returnFocusRef.current = document.activeElement;
    }
    setCommandOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-background bg-grid text-foreground">
      <SkipLink />
      <SiteHeader
        activeSection={activeSection}
        onOpenCommandPalette={openCommandPalette}
      />

      <main id="main" className="relative">
        <Hero onOpenCommandPalette={openCommandPalette} />
        <Pillars />
        <CaseStudies />
        <Experience />
        <Toolbox />
        <Credentials />
        <Contact />
      </main>

      <SiteFooter />
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        returnFocusRef={returnFocusRef}
      />
    </div>
  );
}
