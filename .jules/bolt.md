# Bolt's Journal - Critical Learnings

## 2024-05-24 - Search Input Performance
**Learning:** In pages with many items (like client lists), triggering a full DOM re-render on every keystroke causes significant UI jank. Debouncing the input event is a high-impact, low-effort optimization.
**Action:** Always check for `input` or `scroll` events that trigger expensive DOM updates or network requests and apply debouncing/throttling.
