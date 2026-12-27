# Changelog

All notable changes to this project will be documented in this file.

The format is based on "Keep a Changelog" and aims to make it easy for
contributors and users to follow meaningful changes over time.

Unreleased
----------

### Added
- Internationalization (i18n) support via `@ngx-translate/core` v18, with English and German translations (#1)
  - Language resolution on startup: stored preference → browser language → English fallback
  - DE/EN language button in the toolbar, persisted across sessions
  - Developer documentation for adding translations and new languages (`docs/internationalization.md`)

### Changed
- Reduce the frontend to the raffstore page; `/` and unknown routes redirect to `/raffstores`
- Replace the sidebar layout with a plain toolbar
- Bootstrap now uses `platformBrowser()` from `@angular/platform-browser`

### Removed
- Dashboard, monitor, datapoints, devices, locations, functions, charts, history, logs, settings, setup and login pages, including their services and models
- Logout button (it only navigated to the dashboard)
- Unused `echarts` and `ngx-echarts` dependencies and the Material Icons font
- Deprecated `@angular/platform-browser-dynamic` and unused `@angular/animations` dependencies

### Security
- BFF no longer proxies the native gateway API (`/api/v2/*`) and WebSocket (`/messaging/ws`), which were reachable without caller authentication

### Known limitations
- The raffstore overview page still contains hard-coded German labels
- Translation key parity between languages is currently checked manually; no automated CI check exists yet

Guidelines
----------
- Add a short, plain-language entry for each pull request or notable change.
- Use categories such as Added, Changed, Deprecated, Removed, Fixed, Security.
- Keep entries under Unreleased until you create a release tag, then move them
  under the release date/version.

Example entry
-------------
```markdown
### Fixed
- Prevent crash when X is missing on startup (PR #123)
```
