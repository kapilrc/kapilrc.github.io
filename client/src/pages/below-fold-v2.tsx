import type React from 'react';
import AgenticEngineering from '@/components/sections/agentic-engineering';
import BlueprintsCallout from '@/components/sections/blueprints-callout';
import Contact from '@/components/sections/contact';
import Credentials from '@/components/sections/credentials';
import Experience from '@/components/sections/experience';
import Toolbox from '@/components/sections/toolbox';

export default function BelowFoldV2(): React.JSX.Element {
  return (
    <>
      <BlueprintsCallout />
      <AgenticEngineering />
      <Experience />
      <Toolbox />
      <Credentials />
      <Contact />
    </>
  );
}
