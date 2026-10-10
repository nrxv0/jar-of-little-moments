import { Memory, Collection } from '../types';
import { INITIAL_MEMORIES, INITIAL_COLLECTIONS } from '../data/constants';

const MEMORIES_STORAGE_KEY = 'little_moments_memories_v1';
const COLLECTIONS_STORAGE_KEY = 'little_moments_collections_v1';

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
