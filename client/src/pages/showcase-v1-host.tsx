import type React from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import ShowcaseV1, { type ShowcaseV1Props } from '@/showcases/v1';

/**
 * Lazy-loaded host for the frozen Iteration 1 (`v1`) showcase.
 * Loaded only when the user selects `v1`, keeping `framer-motion`
 * completely out of the `v2` initial entry bundle.
 */
export default function ShowcaseV1Host(
  props: ShowcaseV1Props,
): React.JSX.Element {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ShowcaseV1 {...props} />
      </LazyMotion>
    </MotionConfig>
  );
}
