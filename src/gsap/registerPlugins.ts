import gsap from 'gsap';
// eslint-disable-next-line @typescript-eslint/naming-convention
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import { Flip } from 'gsap/dist/Flip';

/**
 * Importing anything from `@mediamonks/react-kit/gsap` registers these plugins. Projects rely on
 * that without registering them themselves, so it stays until the next major version.
 *
 * This file and `gsap.ts` are in `sideEffects` in package.json, so bundlers keep them. They leave
 * out every other file that isn't used, such as SplitTextWrapper, which imports `react-dom/server`.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, Flip, SplitText);
}
