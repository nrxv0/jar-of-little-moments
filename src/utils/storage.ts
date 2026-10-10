import { Memory, Collection, JarPersonalization } from '../types';
import { INITIAL_MEMORIES, INITIAL_COLLECTIONS } from '../data/constants';
import { DEFAULT_PERSONALIZATION } from '../data/personalization';

const MEMORIES_STORAGE_KEY = 'little_moments_memories_v1';
const COLLECTIONS_STORAGE_KEY = 'little_moments_collections_v1';
const PERSONALIZATION_STORAGE_KEY = 'little_moments_personalization_v1';

export function getStoredMemories(): Memory[] {
  if (typeof window === 'undefined') return INITIAL_MEMORIES;
  try {
    const raw = localStorage.getItem(MEMORIES_STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(INITIAL_MEMORIES));
      return INITIAL_MEMORIES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return INITIAL_MEMORIES;
    }

    // If the storage contains the exact legacy 24 starter pack without user additions,
    // seamlessly migrate to the reduced starter pack
    const isLegacy24Default =
      parsed.length === 24 &&
      parsed.every((m: Memory) => m.id && m.id.startsWith('mem-') && parseInt(m.id.replace('mem-', ''), 10) <= 24);

    if (isLegacy24Default) {
      localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(INITIAL_MEMORIES));
      return INITIAL_MEMORIES;
    }

    // If the storage contains the 5 starter pack with old 2024 dates, seamlessly update their dates
    const isLegacy2024StarterPack =
      parsed.length === 5 &&
      parsed.every((m: Memory) => ['mem-1', 'mem-2', 'mem-3', 'mem-4', 'mem-5'].includes(m.id)) &&
      parsed.some((m: Memory) => m.date && m.date.startsWith('2024-'));

    if (isLegacy2024StarterPack) {
      localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(INITIAL_MEMORIES));
      return INITIAL_MEMORIES;
    }

    // Preserve the user's memories, including an empty array when jar is emptied!
    return parsed;
  } catch (e) {
    console.error('Failed to parse stored memories:', e);
    return INITIAL_MEMORIES;
  }
}

export function saveStoredMemories(memories: Memory[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(memories));
  } catch (e) {
    console.error('Failed to save memories:', e);
  }
}

export function getStoredCollections(): Collection[] {
  if (typeof window === 'undefined') return INITIAL_COLLECTIONS;
  try {
    const raw = localStorage.getItem(COLLECTIONS_STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(INITIAL_COLLECTIONS));
      return INITIAL_COLLECTIONS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return INITIAL_COLLECTIONS;
    }
    // Return parsed even if empty array (when user deletes all collections)
    return parsed;
  } catch (e) {
    return INITIAL_COLLECTIONS;
  }
}

export function saveStoredCollections(collections: Collection[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(collections));
  } catch (e) {
    console.error('Failed to save collections:', e);
  }
}

export function resetToDefaults(): { memories: Memory[]; collections: Collection[] } {
  localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(INITIAL_MEMORIES));
  localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(INITIAL_COLLECTIONS));
  return { memories: INITIAL_MEMORIES, collections: INITIAL_COLLECTIONS };
}

export function getStoredPersonalization(): JarPersonalization {
  if (typeof window === 'undefined') return DEFAULT_PERSONALIZATION;
  try {
    const raw = localStorage.getItem(PERSONALIZATION_STORAGE_KEY);
    if (!raw) return DEFAULT_PERSONALIZATION;
    const parsed = JSON.parse(raw);
    return {
      jarName:
        typeof parsed.jarName === 'string' && parsed.jarName.trim().length > 0
          ? parsed.jarName.trim()
          : DEFAULT_PERSONALIZATION.jarName,
      atmosphere: ['daylight', 'sunset', 'midnight'].includes(parsed.atmosphere)
        ? parsed.atmosphere
        : DEFAULT_PERSONALIZATION.atmosphere,
      palette: [
        'warm-cream',
        'sage-green',
        'dusty-rose',
        'lavender',
        'butter-yellow',
      ].includes(parsed.palette)
        ? parsed.palette
        : DEFAULT_PERSONALIZATION.palette,
    };
  } catch (e) {
    console.error('Failed to parse stored personalization:', e);
    return DEFAULT_PERSONALIZATION;
  }
}

export function saveStoredPersonalization(personalization: JarPersonalization): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PERSONALIZATION_STORAGE_KEY, JSON.stringify(personalization));
  } catch (e) {
    console.error('Failed to save personalization:', e);
  }
}

export function resetStoredPersonalization(): JarPersonalization {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(
        PERSONALIZATION_STORAGE_KEY,
        JSON.stringify(DEFAULT_PERSONALIZATION)
      );
    } catch (e) {
      console.error('Failed to reset personalization storage:', e);
    }
  }
  return DEFAULT_PERSONALIZATION;
}
