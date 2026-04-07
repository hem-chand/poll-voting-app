import { Injectable, signal, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export type Theme = 'dark' | 'light' | 'colorful';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storageKey = 'app-theme';

  // State using Signal
  readonly currentTheme = signal<Theme>(this.getInitialTheme());

  constructor() {
    // React to theme changes
    effect(() => {
      const theme = this.currentTheme();
      this.applyTheme(theme);
    });
  }

  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    localStorage.setItem(this.storageKey, theme);
  }

  private getInitialTheme(): Theme {
    const saved = localStorage.getItem(this.storageKey) as Theme;
    if (saved === 'light' || saved === 'dark' || saved === 'colorful') {
      return saved;
    }
    return 'dark'; // Default
  }

  private applyTheme(theme: Theme): void {
    const body = this.document.body;
    body.classList.remove('theme-dark', 'theme-light', 'theme-colorful');
    body.classList.add(`theme-${theme}`);
  }
}
