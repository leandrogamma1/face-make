## 2026-06-19 - Debouncing Search in `cliente_lista.html`
**Learning:** In multi-page applications (MPA) using Vanilla JS and DOM manipulation, frequently re-rendering large lists on every `input` event (keystroke) can cause noticeable lag and high CPU usage.
**Action:** Always implement a debounce utility (typically 300ms) for search inputs that trigger full DOM reconstructions via `innerHTML = ""`.
