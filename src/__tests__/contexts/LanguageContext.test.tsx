import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('LanguageContext', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('should provide default language as English', () => {
    const { result } = renderHook(() => useLanguage(), {
      wrapper: LanguageProvider
    });

    expect(result.current.language).toBe('en');
  });

  it('should switch language to Spanish', () => {
    const { result } = renderHook(() => useLanguage(), {
      wrapper: LanguageProvider
    });

    act(() => {
      result.current.setLanguage('es');
    });

    expect(result.current.language).toBe('es');
  });

  it('should persist language preference to localStorage', () => {
    const { result } = renderHook(() => useLanguage(), {
      wrapper: LanguageProvider
    });

    act(() => {
      result.current.setLanguage('es');
    });

    expect(localStorage.getItem('preferredLanguage')).toBe('es');
  });

  it('should load saved language preference from localStorage', () => {
    localStorage.setItem('preferredLanguage', 'es');

    const { result } = renderHook(() => useLanguage(), {
      wrapper: LanguageProvider
    });

    expect(result.current.language).toBe('es');
  });

  it('should provide translation object', () => {
    const { result } = renderHook(() => useLanguage(), {
      wrapper: LanguageProvider
    });

    expect(result.current.t).toBeDefined();
    expect(result.current.t.nav).toBeDefined();
    expect(result.current.t.hero).toBeDefined();
  });

  it('should update translations when language changes', () => {
    const { result } = renderHook(() => useLanguage(), {
      wrapper: LanguageProvider
    });

    const englishNav = result.current.t.nav;

    act(() => {
      result.current.setLanguage('es');
    });

    const spanishNav = result.current.t.nav;

    // Verify translations are different
    expect(englishNav).not.toEqual(spanishNav);
  });
});
