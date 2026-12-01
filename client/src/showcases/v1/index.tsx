import type React from 'react';
import Hero from './hero';
import Pillars from './pillars';
import CaseStudies from './case-studies';
import Experience from './experience';
import Toolbox from './toolbox';
import Credentials from './credentials';
import Contact from './contact';

export interface ShowcaseV1Props {
  onOpenCommandPalette?: (trigger?: HTMLElement | null) => void;
}

export default function ShowcaseV1({
  onOpenCommandPalette,
}: ShowcaseV1Props = {}): React.JSX.Element {
  return (
    <>
      <Hero onOpenCommandPalette={onOpenCommandPalette} />
      <Pillars />
      <CaseStudies />
      <Experience />
      <Toolbox />
      <Credentials />
      <Contact />
    </>
  );
}
