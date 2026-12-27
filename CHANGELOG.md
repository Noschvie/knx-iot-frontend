# Changelog

All notable changes to this project will be documented in this file.

The format is based on "Keep a Changelog" and aims to make it easy for
contributors and users to follow meaningful changes over time.

Unreleased
----------

### Added
- UI texts in `src/assets/i18n/de.json`, loaded via `@ngx-translate/core` v18 (`docs/internationalization.md`)

### Changed
- Make the UI German only, without language switcher or browser language detection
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
