import { AccentPaletteId, JarAtmosphere } from '../types';

export interface ThemeColors {
  // Page backgrounds
  bgMain: string;
  bgSecondary: string;
  bgCard: string;
  bgCardElevated: string;
  bgInput: string;
  
  // Borders & Dividers
  borderSubtle: string;
  borderStrong: string;
  borderInput: string;

  // Text hierarchy
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;

  // Primary Action (Buttons, active states)
  primaryBg: string;
  primaryHover: string;
  primaryText: string;
  primaryContainer: string;
  primaryContainerText: string;

  // Secondary & Accents
  accentWarm: string;
  accentSoft: string;
  accentBadgeBg: string;
  accentBadgeText: string;
  accentBadgeBorder: string;

  // Nav
  navBg: string;
  navBorder: string;
  navActiveBg: string;
  navActiveText: string;
  navInactiveText: string;
  navInactiveHoverBg: string;
  navInactiveHoverText: string;

  // Washi tape & Ribbons
  washiTapeBg: string;
  washiTapeBorder: string;
  washiTapeText: string;
  washiTapeHeart: string;

  // Jar specific accents
  jarGlowDot: string;
  jarWoodShelf: string;
  jarWoodShelfBorder: string;

  // Focus rings & Selection
  focusRing: string;
  selectionBg: string;
  selectionText: string;

  // Dot pattern for paper-texture
  dotPatternColor: string;
}

export interface PaletteThemeDefinition {
  id: AccentPaletteId;
  name: string;
  tagline: string;
  description: string;
  primarySwatch: string;
  secondarySwatch: string;
  colors: ThemeColors;
}

export const PALETTE_THEMES: Record<AccentPaletteId, PaletteThemeDefinition> = {
  'warm-cream': {
    id: 'warm-cream',
    name: 'Warm Cream',
    tagline: 'Cozy Parchment & Vanilla Warmth',
    description: 'A warm, light scrapbook theme with ivory backgrounds, parchment surfaces, soft peach accents, muted brown text, and delicate golden details.',
    primarySwatch: '#F4E7D3',
    secondarySwatch: '#D5BE99',
    colors: {
      bgMain: '#fff8f5',
      bgSecondary: '#fff1e8',
      bgCard: '#ffffff',
      bgCardElevated: '#fae4d5',
      bgInput: '#ffffff',
      borderSubtle: '#ebd6c7',
      borderStrong: '#d5be99',
      borderInput: '#ebd6c7',
      textPrimary: '#241910',
      textSecondary: '#444841',
      textMuted: '#795153',
      textInverse: '#ffffff',
      primaryBg: '#a9b7a0',
      primaryHover: '#55624f',
      primaryText: '#3c4836',
      primaryContainer: '#ffeadb',
      primaryContainerText: '#241910',
      accentWarm: '#cab067',
      accentSoft: '#fdc7c9',
      accentBadgeBg: '#fde092',
      accentBadgeText: '#715c1c',
      accentBadgeBorder: '#ebd6c7',
      navBg: '#fff8f5',
      navBorder: '#ebd6c7',
      navActiveBg: '#ffeadb',
      navActiveText: '#241910',
      navInactiveText: '#444841',
      navInactiveHoverBg: '#fae4d5',
      navInactiveHoverText: '#241910',
      washiTapeBg: '#fae4d5',
      washiTapeBorder: '#ebd6c7',
      washiTapeText: '#241910',
      washiTapeHeart: '#715c1c',
      jarGlowDot: '#cab067',
      jarWoodShelf: '#ebd6c7',
      jarWoodShelfBorder: '#d9ccba',
      focusRing: '#cab067',
      selectionBg: '#fdc7c9',
      selectionText: '#301215',
      dotPatternColor: '#eadbc9',
    },
  },

  'sage-green': {
    id: 'sage-green',
    name: 'Sage Green',
    tagline: 'Fresh Eucalyptus & Botanical Calm',
    description: 'A calming botanical theme with pale sage backgrounds, warm off-white surfaces, deeper eucalyptus accents, muted olive details, and readable forest-green text.',
    primarySwatch: '#BDCBB3',
    secondarySwatch: '#8F9F86',
    colors: {
      bgMain: '#f4f7f2',
      bgSecondary: '#eaf0e7',
      bgCard: '#ffffff',
      bgCardElevated: '#e1ebd9',
      bgInput: '#ffffff',
      borderSubtle: '#cad9c5',
      borderStrong: '#8f9f86',
      borderInput: '#cad9c5',
      textPrimary: '#1f2e1d',
      textSecondary: '#3a4a35',
      textMuted: '#586b52',
      textInverse: '#ffffff',
      primaryBg: '#8f9f86',
      primaryHover: '#4d5d47',
      primaryText: '#ffffff',
      primaryContainer: '#dbe6d6',
      primaryContainerText: '#1f2e1d',
      accentWarm: '#6f8366',
      accentSoft: '#cfe0cb',
      accentBadgeBg: '#e2edd9',
      accentBadgeText: '#2d3f2b',
      accentBadgeBorder: '#cad9c5',
      navBg: '#f4f7f2',
      navBorder: '#cad9c5',
      navActiveBg: '#dbe6d6',
      navActiveText: '#1f2e1d',
      navInactiveText: '#3a4a35',
      navInactiveHoverBg: '#e2edd9',
      navInactiveHoverText: '#1f2e1d',
      washiTapeBg: '#e3eee0',
      washiTapeBorder: '#cad9c5',
      washiTapeText: '#1f2e1d',
      washiTapeHeart: '#4d5d47',
      jarGlowDot: '#8f9f86',
      jarWoodShelf: '#cad9c5',
      jarWoodShelfBorder: '#a9baa4',
      focusRing: '#8f9f86',
      selectionBg: '#cfe0cb',
      selectionText: '#1f2e1d',
      dotPatternColor: '#d2dfcf',
    },
  },

  'dusty-rose': {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    tagline: 'Pressed Petals & Romantic Keepsakes',
    description: 'A romantic but understated theme with soft blush backgrounds, warm pink-beige surfaces, muted rose accents, and deep mauve-brown text.',
    primarySwatch: '#EEB9BB',
    secondarySwatch: '#C99496',
    colors: {
      bgMain: '#faf3f3',
      bgSecondary: '#f7e7e8',
      bgCard: '#ffffff',
      bgCardElevated: '#f6dbde',
      bgInput: '#ffffff',
      borderSubtle: '#edd0d3',
      borderStrong: '#c99496',
      borderInput: '#edd0d3',
      textPrimary: '#381e22',
      textSecondary: '#5a3d42',
      textMuted: '#7f5960',
      textInverse: '#ffffff',
      primaryBg: '#c99496',
      primaryHover: '#7e4e53',
      primaryText: '#ffffff',
      primaryContainer: '#f5d6d9',
      primaryContainerText: '#381e22',
      accentWarm: '#b27377',
      accentSoft: '#fcdfe2',
      accentBadgeBg: '#f7dfe2',
      accentBadgeText: '#5a3136',
      accentBadgeBorder: '#edd0d3',
      navBg: '#faf3f3',
      navBorder: '#edd0d3',
      navActiveBg: '#f5d6d9',
      navActiveText: '#381e22',
      navInactiveText: '#5a3d42',
      navInactiveHoverBg: '#fae3e5',
      navInactiveHoverText: '#381e22',
      washiTapeBg: '#fae3e5',
      washiTapeBorder: '#edd0d3',
      washiTapeText: '#381e22',
      washiTapeHeart: '#a6656a',
      jarGlowDot: '#c99496',
      jarWoodShelf: '#edd0d3',
      jarWoodShelfBorder: '#d6b2b6',
      focusRing: '#c99496',
      selectionBg: '#fcdfe2',
      selectionText: '#381e22',
      dotPatternColor: '#ebd2d5',
    },
  },

  'lavender': {
    id: 'lavender',
    name: 'Lavender',
    tagline: 'Dreamy Twilight & Quiet Reflection',
    description: 'A dreamy, elegant theme with pale lavender backgrounds, soft lilac surfaces, dusty purple accents, and deep plum text.',
    primarySwatch: '#E8D5F2',
    secondarySwatch: '#CCA8DC',
    colors: {
      bgMain: '#f8f4fb',
      bgSecondary: '#f2eaf7',
      bgCard: '#ffffff',
      bgCardElevated: '#ebdef3',
      bgInput: '#ffffff',
      borderSubtle: '#e0cfee',
      borderStrong: '#b38ec9',
      borderInput: '#e0cfee',
      textPrimary: '#2d1838',
      textSecondary: '#4c3559',
      textMuted: '#6f5080',
      textInverse: '#ffffff',
      primaryBg: '#b38ec9',
      primaryHover: '#6a4781',
      primaryText: '#ffffff',
      primaryContainer: '#eddcf6',
      primaryContainerText: '#2d1838',
      accentWarm: '#8f67aa',
      accentSoft: '#f2e5fa',
      accentBadgeBg: '#eee0f7',
      accentBadgeText: '#4e2a63',
      accentBadgeBorder: '#e0cfee',
      navBg: '#f8f4fb',
      navBorder: '#e0cfee',
      navActiveBg: '#eddcf6',
      navActiveText: '#2d1838',
      navInactiveText: '#4c3559',
      navInactiveHoverBg: '#f3e6fa',
      navInactiveHoverText: '#2d1838',
      washiTapeBg: '#f1e2f8',
      washiTapeBorder: '#e0cfee',
      washiTapeText: '#2d1838',
      washiTapeHeart: '#8f67aa',
      jarGlowDot: '#b38ec9',
      jarWoodShelf: '#e0cfee',
      jarWoodShelfBorder: '#caaed8',
      focusRing: '#b38ec9',
      selectionBg: '#f2e5fa',
      selectionText: '#2d1838',
      dotPatternColor: '#dfcee8',
    },
  },

  'butter-yellow': {
    id: 'butter-yellow',
    name: 'Butter Yellow',
    tagline: 'Morning Sunshine & Gentle Honey',
    description: 'A cheerful, gentle theme with pale buttery backgrounds, creamy surfaces, warm honey accents, and rich muted brown text.',
    primarySwatch: '#FDE092',
    secondarySwatch: '#CAB067',
    colors: {
      bgMain: '#fffcf2',
      bgSecondary: '#fdf5dc',
      bgCard: '#ffffff',
      bgCardElevated: '#f9eac3',
      bgInput: '#ffffff',
      borderSubtle: '#edd8a4',
      borderStrong: '#cab067',
      borderInput: '#edd8a4',
      textPrimary: '#342407',
      textSecondary: '#533e14',
      textMuted: '#795d22',
      textInverse: '#ffffff',
      primaryBg: '#cab067',
      primaryHover: '#7e6417',
      primaryText: '#342407',
      primaryContainer: '#faeec7',
      primaryContainerText: '#342407',
      accentWarm: '#df9e28',
      accentSoft: '#fef1cf',
      accentBadgeBg: '#fcecb3',
      accentBadgeText: '#5d4107',
      accentBadgeBorder: '#edd8a4',
      navBg: '#fffcf2',
      navBorder: '#edd8a4',
      navActiveBg: '#faeec7',
      navActiveText: '#342407',
      navInactiveText: '#533e14',
      navInactiveHoverBg: '#fdf3d1',
      navInactiveHoverText: '#342407',
      washiTapeBg: '#faeec7',
      washiTapeBorder: '#edd8a4',
      washiTapeText: '#342407',
      washiTapeHeart: '#9a7516',
      jarGlowDot: '#cab067',
      jarWoodShelf: '#edd8a4',
      jarWoodShelfBorder: '#dbbe7b',
      focusRing: '#cab067',
      selectionBg: '#fef1cf',
      selectionText: '#342407',
      dotPatternColor: '#f1dfb3',
    },
  },
};

/**
 * Redesigned Midnight Glow as a luxurious, cozy dark theme:
 * Main background: deep muted aubergine/plum (#211B29)
 * Secondary background: warm dark mauve (#2D2435)
 * Elevated surfaces & cards: soft cocoa-plum (#382C40)
 * Borders: muted dusty mauve (#59465F)
 * Primary text: warm ivory (#F4EBDD)
 * Secondary text: soft lavender-gray (#C5B7CC)
 * Primary accents: dusty rose and muted lavender (#C99496, #B38EC9)
 * Secondary accents: soft champagne gold (#E5C989)
 */
export const MIDNIGHT_DARK_THEME: ThemeColors = {
  bgMain: '#211B29',
  bgSecondary: '#2D2435',
  bgCard: '#382C40',
  bgCardElevated: '#44364D',
  bgInput: '#2D2435',
  borderSubtle: '#59465F',
  borderStrong: '#7A6282',
  borderInput: '#59465F',
  textPrimary: '#F4EBDD',
  textSecondary: '#C5B7CC',
  textMuted: '#9E8DA8',
  textInverse: '#211B29',
  primaryBg: '#C99496',
  primaryHover: '#DCA7A9',
  primaryText: '#211B29',
  primaryContainer: '#4E3B57',
  primaryContainerText: '#F4EBDD',
  accentWarm: '#E5C989',
  accentSoft: '#B38EC9',
  accentBadgeBg: '#44344E',
  accentBadgeText: '#F4EBDD',
  accentBadgeBorder: '#59465F',
  navBg: '#211B29',
  navBorder: '#59465F',
  navActiveBg: '#44364D',
  navActiveText: '#F4EBDD',
  navInactiveText: '#C5B7CC',
  navInactiveHoverBg: '#382C40',
  navInactiveHoverText: '#F4EBDD',
  washiTapeBg: '#4A3B52',
  washiTapeBorder: '#59465F',
  washiTapeText: '#F4EBDD',
  washiTapeHeart: '#E5C989',
  jarGlowDot: '#E5C989',
  jarWoodShelf: '#44364D',
  jarWoodShelfBorder: '#59465F',
  focusRing: '#C99496',
  selectionBg: '#4E3B57',
  selectionText: '#F4EBDD',
  dotPatternColor: '#362A40',
};

/**
 * Resolves the effective ThemeColors based on the user's selected palette and atmosphere.
 * If atmosphere is 'midnight', it seamlessly blends the cozy dark theme with subtle tint from the selected palette!
 */
export function getEffectiveTheme(paletteId: AccentPaletteId, atmosphere: JarAtmosphere): ThemeColors {
  const basePalette = PALETTE_THEMES[paletteId] || PALETTE_THEMES['warm-cream'];
  if (atmosphere === 'midnight') {
    // If user chose a specific palette, infuse the dark theme with that palette's accent touches
    return {
      ...MIDNIGHT_DARK_THEME,
      primaryBg: basePalette.colors.primaryBg,
      primaryHover: basePalette.colors.primaryHover,
      primaryText: '#211B29',
      focusRing: basePalette.colors.focusRing,
      accentWarm: basePalette.colors.accentWarm,
      washiTapeHeart: basePalette.colors.washiTapeHeart,
    };
  }
  return basePalette.colors;
}

/**
 * Injects CSS variables onto :root (or document.documentElement) so all CSS and inline styles
 * automatically update consistently and immediately across the entire page.
 */
export function applyThemeToCssVariables(theme: ThemeColors, atmosphere: JarAtmosphere): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  const isDark = atmosphere === 'midnight';
  root.style.colorScheme = isDark ? 'dark' : 'light';
  root.classList.toggle('dark', isDark);

  // Backgrounds
  root.style.setProperty('--theme-bg-main', theme.bgMain);
  root.style.setProperty('--theme-bg-secondary', theme.bgSecondary);
  root.style.setProperty('--theme-bg-card', theme.bgCard);
  root.style.setProperty('--theme-bg-card-elevated', theme.bgCardElevated);
  root.style.setProperty('--theme-bg-input', theme.bgInput);

  // Borders
  root.style.setProperty('--theme-border-subtle', theme.borderSubtle);
  root.style.setProperty('--theme-border-strong', theme.borderStrong);
  root.style.setProperty('--theme-border-input', theme.borderInput);

  // Text
  root.style.setProperty('--theme-text-primary', theme.textPrimary);
  root.style.setProperty('--theme-text-secondary', theme.textSecondary);
  root.style.setProperty('--theme-text-muted', theme.textMuted);
  root.style.setProperty('--theme-text-inverse', theme.textInverse);

  // Primary
  root.style.setProperty('--theme-primary-bg', theme.primaryBg);
  root.style.setProperty('--theme-primary-hover', theme.primaryHover);
  root.style.setProperty('--theme-primary-text', theme.primaryText);
  root.style.setProperty('--theme-primary-container', theme.primaryContainer);
  root.style.setProperty('--theme-primary-container-text', theme.primaryContainerText);

  // Accents & Badges
  root.style.setProperty('--theme-accent-warm', theme.accentWarm);
  root.style.setProperty('--theme-accent-soft', theme.accentSoft);
  root.style.setProperty('--theme-accent-badge-bg', theme.accentBadgeBg);
  root.style.setProperty('--theme-accent-badge-text', theme.accentBadgeText);
  root.style.setProperty('--theme-accent-badge-border', theme.accentBadgeBorder);

  // Nav
  root.style.setProperty('--theme-nav-bg', theme.navBg);
  root.style.setProperty('--theme-nav-border', theme.navBorder);
  root.style.setProperty('--theme-nav-active-bg', theme.navActiveBg);
  root.style.setProperty('--theme-nav-active-text', theme.navActiveText);
  root.style.setProperty('--theme-nav-inactive-text', theme.navInactiveText);
  root.style.setProperty('--theme-nav-inactive-hover-bg', theme.navInactiveHoverBg);
  root.style.setProperty('--theme-nav-inactive-hover-text', theme.navInactiveHoverText);

  // Washi tape & Shelves
  root.style.setProperty('--theme-washi-bg', theme.washiTapeBg);
  root.style.setProperty('--theme-washi-border', theme.washiTapeBorder);
  root.style.setProperty('--theme-washi-text', theme.washiTapeText);
  root.style.setProperty('--theme-washi-heart', theme.washiTapeHeart);
  root.style.setProperty('--theme-jar-shelf', theme.jarWoodShelf);
  root.style.setProperty('--theme-jar-shelf-border', theme.jarWoodShelfBorder);
  root.style.setProperty('--theme-focus-ring', theme.focusRing);
  root.style.setProperty('--theme-selection-bg', theme.selectionBg);
  root.style.setProperty('--theme-selection-text', theme.selectionText);
  root.style.setProperty('--theme-dot-pattern', theme.dotPatternColor);

  // Also update html and body background to avoid white flashing on scroll
  document.body.style.backgroundColor = theme.bgMain;
  document.body.style.color = theme.textPrimary;
}
