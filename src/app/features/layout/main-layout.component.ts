import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SUPPORTED_LANGUAGES, SupportedLanguage, LANGUAGE_STORAGE_KEY } from '@core/i18n/i18n.constants';

@Component({
  standalone: false,
  selector: 'app-main-layout',
  template: `
    <mat-toolbar class="top-bar">
      <span class="toolbar-title">{{ 'common.appName' | translate }}</span>
      <span class="spacer"></span>
      <button mat-button
              [attr.aria-label]="'language.switch' | translate"
              [title]="'language.switch' | translate"
              (click)="switchLanguage()">
        {{ nextLanguage.toUpperCase() }}
      </button>
    </mat-toolbar>

    <main class="page-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .top-bar {
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .toolbar-title {
      font-size: 1rem;
      font-weight: 500;
    }

    .spacer {
      flex: 1;
    }

    .page-content {
      padding: 24px;
    }

    @media (max-width: 640px) {
      .page-content {
        padding: 8px;
      }
    }
  `]
})
export class MainLayoutComponent {
  private readonly translate = inject(TranslateService);

  /** Language the toolbar button switches to. */
  get nextLanguage(): SupportedLanguage {
    const index = SUPPORTED_LANGUAGES.indexOf(this.translate.currentLang() as SupportedLanguage);
    return SUPPORTED_LANGUAGES[(index + 1) % SUPPORTED_LANGUAGES.length];
  }

  switchLanguage(): void {
    const lang = this.nextLanguage;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    this.translate.use(lang).subscribe();
  }
}
