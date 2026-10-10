export type StarColorId =
  | 'butter'
  | 'lavender'
  | 'dusty-rose'
  | 'sage'
  | 'sky'
  | 'peach'
  | 'cream';

export interface StarColor {
  id: StarColorId;
  name: string;
  fill: string;
  darkFill: string;
  lightFill: string;
  badgeBg: string;
  badgeText: string;
  meaning: string;
}

export type MoodId =
  | 'peaceful'
  | 'loved'
  | 'grateful'
  | 'serenity'
  | 'cozy'
  | 'joyful'
  | 'hopeful';

export interface Mood {
  id: MoodId;
  name: string;
  emoji: string;
  icon: string;
  bgClass: string;
  textClass: string;
}

export interface Memory {
  id: string;
  title: string;
  body: string;
  mood: MoodId;
  starColor: StarColorId;
  starNumber: number;
  date: string; // ISO date string e.g. "2024-10-22"
  formattedDate: string; // "October 22, 2024"
  time?: string;
  imageUrl?: string;
  imageAlt?: string;
  location?: string;
  collectionId?: string;
  favorited?: boolean;
  unfoldedCount?: number;
  // Jar visual positioning (percentage or fixed offsets for natural jar settlement)
  xOffset?: number; // 0 to 100% inside jar
  yOffset?: number; // 0 to 100% inside jar
  rotation?: number; // degrees
  scale?: number;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  icon: string;
  accentColor: string;
}

export type ActiveTab =
  | 'my-jar'
  | 'add-a-memory'
  | 'memory-journal'
  | 'calendar'
  | 'surprise-me'
  | 'collections'
  | 'about';

export type JarAtmosphere = 'daylight' | 'sunset' | 'midnight';

export type AccentPaletteId =
  | 'warm-cream'
  | 'sage-green'
  | 'dusty-rose'
  | 'lavender'
  | 'butter-yellow';

export interface JarPersonalization {
  jarName: string;
  atmosphere: JarAtmosphere;
  palette: AccentPaletteId;
}
