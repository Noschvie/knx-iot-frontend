# UI Texts

The UI is **German only**. There is no language switcher and no browser language detection.

Texts are loaded with `@ngx-translate/core` and `@ngx-translate/http-loader` (v18) from a single file, `src/assets/i18n/de.json`. The language code is set in `src/app/core/i18n/i18n.constants.ts` (`APP_LANGUAGE`) and activated in `app.module.ts` before the app renders.

Keys are nested and dot-separated, grouped by area (`common`, `raffstore`):

```html
<span>{{ 'raffstore.height' | translate }}</span>
<button [attr.aria-label]="'raffstore.close' | translate">
```

Import the standalone `TranslatePipe` into the `imports` array of the owning module.

The raffstore overview page and the favorites contain German labels directly in the code. This is intentional.

KNX terms such as DPT, Group Address (GA) and Individual Address (IA) are not translated.
