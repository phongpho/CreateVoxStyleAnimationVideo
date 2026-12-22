export const THEME = {
  light: {
    paperBase: '#F6F4EE',
    paperShadow: '#EAE6DC',
    groundDark: '#232325',
    inkPrimary: '#1C1C1E',
    voxTeal: '#56B4BC',
    burntRust: '#C24D27',
    signalRed: '#C83E2B',
  },
  archive: {
    woodDark: '#241911',
    woodMid: '#3B2B1E',
    parchment: '#E8D9B5',
    parchmentEdge: '#A67C4E',
    archiveInk: '#181512',
    creamOnWood: '#EFE4C8',
    archiveCrimson: '#A62B20',
    pushpinRed: '#B91C1C',
    woodcutOchre: '#C2521B',
  },
  vox: {
    yellow: '#EAB308',
    highlighter: '#F4CE47',
    stickerWhite: '#FAF7F0',
    folderKraft: '#D6BE90',
    cardCream: '#F5ECDA',
    tealOnPaper: '#2F828A',
  },
} as const;

// TikTok / Shorts 9:16 safe margins (1080x1920)
export const SAFE_9X16 = {
  top: 200,
  bottom: 480, // reserves bottom UI + highlighter caption zone
  left: 56,
  right: 126,
  captionBottom: 388,
} as const;

export const VIDEO_9X16 = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;
