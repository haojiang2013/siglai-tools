'use client';
import { useState, useEffect, useCallback } from 'react';

interface SavedState { favorites: string[]; compare: string[]; }
const KEY = 'siglai-saved';
const MAX = 4;

function load(): SavedState {
  if (typeof window === 'undefined') return { favorites: [], compare: [] };
  try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch { }
  return { favorites: [], compare: [] };
}
function save(s: SavedState) {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(KEY, JSON.stringify(s)); window.dispatchEvent(new CustomEvent('siglai-saved', { detail: s })); } catch { }
}
export function useSavedTools() {
  const [s, setS] = useState<SavedState>({ favorites: [], compare: [] });
  useEffect(() => { setS(load()); const h = (e: Event) => setS((e as CustomEvent).detail); window.addEventListener('siglai-saved', h); return () => window.removeEventListener('siglai-saved', h); }, []);
  const toggleFav = useCallback((id: string) => { const n = load(); const i = n.favorites.indexOf(id); if (i >= 0) n.favorites.splice(i, 1); else n.favorites.push(id); save(n); }, []);
  const toggleCmp = useCallback((id: string) => { const n = load(); const i = n.compare.indexOf(id); if (i >= 0) n.compare.splice(i, 1); else if (n.compare.length < MAX) n.compare.push(id); save(n); }, []);
  const clearCmp = useCallback(() => { const n = load(); n.compare = []; save(n); }, []);
  const isFav = useCallback((id: string) => s.favorites.includes(id), [s.favorites]);
  const isCmp = useCallback((id: string) => s.compare.includes(id), [s.compare]);
  return { state: s, toggleFavorite: toggleFav, toggleCompare: toggleCmp, clearCompare: clearCmp, isFavorite: isFav, isComparing: isCmp, maxCompare: MAX };
}
