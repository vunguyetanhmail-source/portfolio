export type Theme = 'light' | 'dark';
export const THEME_KEY = 'portfolio-theme';
export function resolveTheme(stored: string | null, prefersDark: boolean): Theme {
  return stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light';
}
export function initialTheme(): Theme {
  // The pre-paint script applies the initial theme before React starts.
  return resolveTheme(document.documentElement.dataset.theme ?? null, window.matchMedia('(prefers-color-scheme: dark)').matches);
}
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* private browsing or unavailable storage */ }
}
