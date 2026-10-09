import { Memory, Collection } from '../types';
import { INITIAL_MEMORIES, INITIAL_COLLECTIONS } from '../data/constants';

const MEMORIES_STORAGE_KEY = 'little_moments_memories_v1';
const COLLECTIONS_STORAGE_KEY = 'little_moments_collections_v1';

export function getStoredMemories(): Memory[] {
  if (typeof window === 'undefined') return INITIAL_MEMORIES;
  try {
    const raw = localStorage.getItem(MEMORIES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(INITIAL_MEMORIES));
      return INITIAL_MEMORIES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_MEMORIES;
    }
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
    if (!raw) {
      localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(INITIAL_COLLECTIONS));
      return INITIAL_COLLECTIONS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_COLLECTIONS;
    }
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
