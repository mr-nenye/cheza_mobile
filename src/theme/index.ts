import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/**
 * Semantic colors for the two appearances.
 * Dark values are the colors the screens already use, so dark mode stays the same.
 * Light values come from the light neutrals already in the Figma palette.
 */
export const themes = {
  dark: {
    name: 'dark' as const,
    canvas: '#181b25',
    surface: '#222530',
    surfaceMuted: '#2b303b',
    text: '#ffffff',
    textSecondary: '#99a0ae',
    textTertiary: '#717784',
    textSoft: '#cacfd8',
    border: '#2b303b',
    link: '#6b8aff',
    brand: '#335cff',
    onBrand: '#ffffff',
    paper: '#ffffff',
    ink: '#1c1c1c',
    accent: '#ffffff',
    onAccent: '#1c1c1c',
    control: '#222530',
    controlBorder: '#2b303b',
    scrim20: 'rgba(24,27,37,0.2)',
    scrim35: 'rgba(24,27,37,0.35)',
    scrim0: 'rgba(24,27,37,0)',
    overlay: 'rgba(14,18,27,0.72)',
    status: 'Dark' as const,
  },
  light: {
    name: 'light' as const,
    canvas: '#f5f7fa',
    surface: '#ffffff',
    surfaceMuted: '#e1e4ea',
    text: '#181b25',
    textSecondary: '#525866',
    textTertiary: '#717784',
    textSoft: '#525866',
    border: '#e1e4ea',
    link: '#335cff',
    brand: '#335cff',
    onBrand: '#ffffff',
    paper: '#ffffff',
    ink: '#1c1c1c',
    accent: '#181b25',
    onAccent: '#ffffff',
    control: '#222530',
    controlBorder: '#2b303b',
    scrim20: 'rgba(245,247,250,0.2)',
    scrim35: 'rgba(245,247,250,0.35)',
    scrim0: 'rgba(245,247,250,0)',
    overlay: 'rgba(24,27,37,0.45)',
    status: 'Light' as const,
  },
};

export type ThemeName = keyof typeof themes;
export type ChezaTheme = (typeof themes)[ThemeName];

const THEME_KEY = 'cheza.theme';

let current: ChezaTheme = themes.dark;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme() {
  return useSyncExternalStore(subscribe, () => current, () => current);
}

export function setTheme(name: ThemeName) {
  const next = themes[name];
  if (current === next) return;
  current = next;
  emit();
  if (Platform.OS === 'web') return;
  void SecureStore.setItemAsync(THEME_KEY, name).catch(() => undefined);
}

export async function restoreTheme() {
  if (Platform.OS === 'web') return;
  try {
    const stored = await SecureStore.getItemAsync(THEME_KEY);
    if (stored === 'light' || stored === 'dark') {
      current = themes[stored];
      emit();
    }
  } catch {
    // Keep the dark theme when the saved choice cannot be read.
  }
}
