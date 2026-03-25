'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'ocean-paradise-favorites';

function readFromStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeToStorage(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage quota exceeded or unavailable — fail silently
  }
}

interface UseFavoritesReturn {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  favoritesCount: number;
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<string[]>([]);

  // Hydrate from localStorage after mount to avoid SSR mismatch
  useEffect(() => {
    setFavorites(readFromStorage());
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((current) => {
      const updated = current.includes(id)
        ? current.filter((existingId) => existingId !== id)
        : [...current, id];
      writeToStorage(updated);
      return updated;
    });
  }, []);

  const isFavorite = useCallback(
    (id: string): boolean => favorites.includes(id),
    [favorites],
  );

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    favoritesCount: favorites.length,
  };
}
