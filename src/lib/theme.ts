type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

export function getStoredTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY);
  return (stored === 'light' || stored === 'dark') ? stored : 'light';
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
}

export function initTheme(): void {
  const theme = getStoredTheme();
  applyTheme(theme);
}

export function toggleTheme(): void {
  const current = getStoredTheme();
  const next = current === 'light' ? 'dark' : 'light';
  localStorage.setItem(STORAGE_KEY, next);
  applyTheme(next);
}
