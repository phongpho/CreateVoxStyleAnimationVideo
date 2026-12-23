import { continueRender, delayRender, staticFile } from 'remotion';
import { LOCAL_FONT_FACES } from './localFontsManifest';

let started = false;

const loadLocalFontsOnce = () => {
  if (started || typeof window === 'undefined' || typeof FontFace === 'undefined') {
    return;
  }
  started = true;
  const handle = delayRender('Loading local bundled fonts');
  Promise.all(
    LOCAL_FONT_FACES.map(async (entry) => {
      const face = new FontFace(entry.family, `url("${staticFile(entry.file)}") format("woff2")`, {
        style: entry.style,
        weight: entry.weight,
        unicodeRange: entry.unicodeRange || undefined,
      });
      const loaded = await face.load();
      document.fonts.add(loaded);
    })
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error('Local font load failed:', err);
      continueRender(handle);
    });
};

loadLocalFontsOnce();

export const FONTS = {
  display: "'Oswald', sans-serif",
  serif: "'Playfair Display', serif",
  mono: "'IBM Plex Mono', monospace",
  ui: "'Be Vietnam Pro', sans-serif",
} as const;
