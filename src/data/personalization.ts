import { JarPersonalization, JarAtmosphere, AccentPaletteId } from '../types';

export const DEFAULT_PERSONALIZATION: JarPersonalization = {
  jarName: 'My Little Moments',
  atmosphere: 'daylight',
  palette: 'warm-cream',
};

export interface AccentPaletteConfig {
  id: AccentPaletteId;
  name: string;
  description: string;
  primarySwatch: string;
  secondarySwatch: string;
  // Specific accent styles
  washiBg: string;
  washiBorder: string;
  washiText: string;
  washiHeart: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  accentBadgeBg: string;
  accentBadgeText: string;
  accentBadgeBorder: string;
  activeRing: string;
  accentDot: string;
}

export const ACCENT_PALETTES: Record<AccentPaletteId, AccentPaletteConfig> = {
  'warm-cream': {
    id: 'warm-cream',
    name: 'Warm Cream',
    description: 'Cozy parchment & vanilla warmth',
    primarySwatch: '#F4E7D3',
    secondarySwatch: '#D5BE99',
    washiBg: '#fae4d5',
    washiBorder: '#ebd6c7',
    washiText: '#241910',
    washiHeart: '#715c1c',
    pillBg: '#fff1e8',
    pillBorder: '#ebd6c7',
    pillText: '#444841',
    accentBadgeBg: '#fff1e8',
    accentBadgeText: '#715c1c',
    accentBadgeBorder: '#ebd6c7',
    activeRing: 'ring-[#cab067]',
    accentDot: '#bfa580',
  },
  'sage-green': {
    id: 'sage-green',
    name: 'Sage Green',
    description: 'Fresh eucalyptus & gentle calm',
    primarySwatch: '#BDCBB3',
    secondarySwatch: '#8F9F86',
    washiBg: '#e6ede2',
    washiBorder: '#c2d1bd',
    washiText: '#2d3b28',
    washiHeart: '#55624f',
    pillBg: '#eef3eb',
    pillBorder: '#cad6c5',
    pillText: '#3a4a35',
    accentBadgeBg: '#eef3eb',
    accentBadgeText: '#3e4a38',
    accentBadgeBorder: '#c2d1bd',
    activeRing: 'ring-[#8F9F86]',
    accentDot: '#55624f',
  },
  'dusty-rose': {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    description: 'Pressed petals & soft serenity',
    primarySwatch: '#EEB9BB',
    secondarySwatch: '#C99496',
    washiBg: '#fce8e9',
    washiBorder: '#f1cbcc',
    washiText: '#422023',
    washiHeart: '#7d5356',
    pillBg: '#fdf0f1',
    pillBorder: '#f3c7c9',
    pillText: '#795153',
    accentBadgeBg: '#fdf0f1',
    accentBadgeText: '#7d5356',
    accentBadgeBorder: '#f1cbcc',
    activeRing: 'ring-[#C99496]',
    accentDot: '#7d5356',
  },
  'lavender': {
    id: 'lavender',
    name: 'Lavender',
    description: 'Dreamy twilight & quiet reflection',
    primarySwatch: '#E8D5F2',
    secondarySwatch: '#CCA8DC',
    washiBg: '#f3e8f8',
    washiBorder: '#dfc7ec',
    washiText: '#351c44',
    washiHeart: '#6c4885',
    pillBg: '#f7f0fa',
    pillBorder: '#e2cfea',
    pillText: '#5f3c77',
    accentBadgeBg: '#f7f0fa',
    accentBadgeText: '#6c4885',
    accentBadgeBorder: '#dfc7ec',
    activeRing: 'ring-[#CCA8DC]',
    accentDot: '#6c4885',
  },
  'butter-yellow': {
    id: 'butter-yellow',
    name: 'Butter Yellow',
    description: 'Morning sunshine & joyful warmth',
    primarySwatch: '#FDE092',
    secondarySwatch: '#CAB067',
    washiBg: '#fdf4d7',
    washiBorder: '#f2dea3',
    washiText: '#3f3108',
    washiHeart: '#715c1c',
    pillBg: '#fdf8e6',
    pillBorder: '#f3e1a8',
    pillText: '#6b5413',
    accentBadgeBg: '#fdf8e6',
    accentBadgeText: '#715c1c',
    accentBadgeBorder: '#f2dea3',
    activeRing: 'ring-[#CAB067]',
    accentDot: '#715c1c',
  },
};

export interface AtmosphereConfig {
  id: JarAtmosphere;
  name: string;
  tagline: string;
  containerBg: string;
  containerBorder: string;
  topGlow: string;
  leftGlow: string;
  rightGlow: string;
  jarGlassBg: string;
  jarGlassBorder: string;
  jarShadow: string;
  topStripBg: string;
  topStripText: string;
  topStripBorder: string;
  sceneryText: string;
  woodShelfBg: string;
  woodShelfBorder: string;
  marksColor: string;
  marksLine: string;
  lidRim: string;
  lidCork: string;
  brassNeck: string;
}

export const ATMOSPHERE_CONFIGS: Record<JarAtmosphere, AtmosphereConfig> = {
  daylight: {
    id: 'daylight',
    name: 'Daylight',
    tagline: 'Soft, bright, warm natural light',
    containerBg: 'bg-gradient-to-b from-[#fff1e8]/75 via-[#ffeadb]/55 to-[#fae4d5]/65',
    containerBorder: 'border-[#ebd6c7]/50',
    topGlow: 'bg-[#fde092] opacity-40 blur-2xl',
    leftGlow: 'bg-[#ffdada] opacity-30 blur-xl',
    rightGlow: 'bg-[#d9e7ce] opacity-30 blur-xl',
    jarGlassBg: 'bg-[#ffffff]/75',
    jarGlassBorder: 'border-white/80',
    jarShadow: 'shadow-[0_20px_45px_rgba(81,67,56,0.12),inset_0_1px_6px_rgba(255,255,255,0.95)]',
    topStripBg: 'bg-[#ffffff]/95',
    topStripText: 'text-[#444841]',
    topStripBorder: 'border-[#ebd6c7]/60',
    sceneryText: 'text-[#444841]',
    woodShelfBg: 'bg-[#ebd6c7]',
    woodShelfBorder: 'border-[#d9ccba]',
    marksColor: 'text-[#241910]',
    marksLine: 'bg-[#241910]',
    lidRim: 'bg-[#f4dfcf]/90 group-hover:bg-[#ebd6c7]',
    lidCork: 'bg-[#ebd6c7] border-[#d9ccba]',
    brassNeck: 'bg-[#cab067]/75 border-[#715c1c]/20',
  },
  sunset: {
    id: 'sunset',
    name: 'Golden Sunset',
    tagline: 'Gentle golden glow with warmer amber tones',
    containerBg: 'bg-gradient-to-b from-[#ffeedd]/90 via-[#fcdbb8]/70 to-[#f5c79b]/75',
    containerBorder: 'border-[#eec29f]/60',
    topGlow: 'bg-[#f59e0b] opacity-45 blur-3xl',
    leftGlow: 'bg-[#fb923c] opacity-35 blur-2xl',
    rightGlow: 'bg-[#fde047] opacity-45 blur-2xl',
    jarGlassBg: 'bg-[#fffdf7]/80',
    jarGlassBorder: 'border-[#ffe4a0]/60',
    jarShadow: 'shadow-[0_20px_45px_rgba(180,83,9,0.16),inset_0_1px_8px_rgba(255,251,235,0.95)]',
    topStripBg: 'bg-[#fff7ed]/95',
    topStripText: 'text-[#5f370e]',
    topStripBorder: 'border-[#fed7aa]',
    sceneryText: 'text-[#7c4416]',
    woodShelfBg: 'bg-[#deb896]',
    woodShelfBorder: 'border-[#c69a71]',
    marksColor: 'text-[#573312]',
    marksLine: 'bg-[#573312]',
    lidRim: 'bg-[#f8d7b8]/90 group-hover:bg-[#eec29f]',
    lidCork: 'bg-[#dfb58f] border-[#cc9e75]',
    brassNeck: 'bg-[#d99c42]/85 border-[#8c5210]/30',
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight Glow',
    tagline: 'Warm nighttime glow inspired by a cozy reading nook and starry night',
    containerBg: 'bg-gradient-to-b from-[#2D2435] via-[#251E2E] to-[#1E1725]',
    containerBorder: 'border-[#59465F]/80',
    topGlow: 'bg-[#C99496] opacity-25 blur-3xl',
    leftGlow: 'bg-[#B38EC9] opacity-25 blur-2xl',
    rightGlow: 'bg-[#E5C989] opacity-30 blur-2xl',
    jarGlassBg: 'bg-[#382C40]/75 backdrop-blur-[2px]',
    jarGlassBorder: 'border-[#59465F]/60',
    jarShadow: 'shadow-[0_25px_50px_rgba(15,10,20,0.5),inset_0_1px_5px_rgba(244,235,221,0.12)]',
    topStripBg: 'bg-[#2D2435]/95',
    topStripText: 'text-[#F4EBDD]',
    topStripBorder: 'border-[#59465F]',
    sceneryText: 'text-[#C5B7CC]',
    woodShelfBg: 'bg-[#382C40]',
    woodShelfBorder: 'border-[#59465F]',
    marksColor: 'text-[#F4EBDD]',
    marksLine: 'bg-[#F4EBDD]',
    lidRim: 'bg-[#44364D]/90 group-hover:bg-[#52415C]',
    lidCork: 'bg-[#382C40] border-[#59465F]',
    brassNeck: 'bg-[#A88852]/80 border-[#664D24]/40',
  },
};
