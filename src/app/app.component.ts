import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { PollComponent } from './poll/poll.component';
import { ThemeService, Theme } from './theme.service';

@Component({
  selector: 'app-root',
  imports: [PollComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private readonly themeService = inject(ThemeService);

  readonly currentTheme = this.themeService.currentTheme;

  setTheme(theme: Theme): void {
    this.themeService.setTheme(theme);
  }
}
