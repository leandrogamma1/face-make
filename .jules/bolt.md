## 2025-04-28 - DOM Manipulation Bottlenecks in Vanilla JS
**Learning:** In applications using Vanilla JS without a virtual DOM, frequent re-renders of lists (like on every keystroke in a search input) cause significant performance issues due to O(N) reflows.
**Action:** Always use `DocumentFragment` for batched DOM updates and implement debouncing for search inputs to reduce the number of render cycles.
