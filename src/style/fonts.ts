import { loadFont as loadBeVietnamPro } from '@remotion/google-fonts/BeVietnamPro';
import { loadFont as loadIBMPlexMono } from '@remotion/google-fonts/IBMPlexMono';
import { loadFont as loadOswald } from '@remotion/google-fonts/Oswald';
import { loadFont as loadPlayfairDisplay } from '@remotion/google-fonts/PlayfairDisplay';

const oswald = loadOswald('normal', {
  weights: ['600', '700'],
  subsets: ['latin', 'vietnamese'],
});

const playfairNormal = loadPlayfairDisplay('normal', {
  weights: ['700', '800'],
  subsets: ['latin', 'vietnamese'],
});

loadPlayfairDisplay('italic', {
  weights: ['700', '800'],
  subsets: ['latin', 'vietnamese'],
});

const ibmPlexMono = loadIBMPlexMono('normal', {
  weights: ['400', '600', '700'],
  subsets: ['latin', 'vietnamese'],
});

const beVietnamPro = loadBeVietnamPro('normal', {
  weights: ['500', '700', '800'],
  subsets: ['latin', 'vietnamese'],
});

export const FONTS = {
  display: oswald.fontFamily,
  serif: playfairNormal.fontFamily,
  mono: ibmPlexMono.fontFamily,
  ui: beVietnamPro.fontFamily,
} as const;
