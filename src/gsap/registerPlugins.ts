import gsap from 'gsap';
// eslint-disable-next-line @typescript-eslint/naming-convention
import ScrollTrigger from 'gsap/ScrollTrigger';

/**
 * Importing anything from `@mediamonks/react-kit/gsap` registers ScrollTrigger. Projects rely on
 * that for `scrollTrigger: {}` without registering it themselves, so it stays until the next major
 * version.
 *
 * Flip and SplitText are registered by `useFlip` and `SplitTextWrapper`, so they only end up in a
 * bundle that uses them.
 *
 * This file and `gsap.ts` are in `sideEffects` in package.json, so bundlers keep them. They leave
 * out every other file that isn't used, such as SplitTextWrapper, which imports `react-dom/server`.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}
