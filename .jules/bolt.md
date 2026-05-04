# Bolt's Journal - Critical Learnings

## 2025-05-15 - Top-level returns in ESM modules
**Learning:** ESM modules do not allow top-level `return` statements, which can lead to "Illegal return statement" errors in the browser.
**Action:** When handling authorization or early exits in `<script type="module">`, use conditional blocks (e.g., `if (authorized) { ... }`) or wrap the logic in an immediately invoked async function instead of using top-level `return`.

## 2025-05-15 - DOM Performance in Vanilla JS
**Learning:** Repeatedly clearing `innerHTML` and using `appendChild` in a loop causes multiple reflows and repaints, degrading performance for large lists.
**Action:** Use `DocumentFragment` to batch DOM nodes and `Element.replaceChildren()` to swap the entire content in a single operation.
