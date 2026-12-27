import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-main-layout',
  template: `
    <mat-toolbar class="top-bar">
      <span class="toolbar-title">{{ 'common.appName' | translate }}</span>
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
export class MainLayoutComponent {}
