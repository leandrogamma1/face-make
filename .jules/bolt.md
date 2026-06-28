## 2026-06-28 - Session-based Profile Caching
**Learning:** In Multi-Page Applications (MPA), shared static data like user profiles are fetched redundantly on every page load. Implementing `sessionStorage` caching significantly reduces network latency (1 RTT per navigation) for these assets.
**Action:** Always check for redundant network calls across page transitions in MPA architectures and implement short-lived browser caching where appropriate.

## 2026-06-28 - Illegal ESM Returns
**Learning:** Top-level `return` statements in `<script type="module">` tags cause syntax errors in browsers. This prevents authentication guards or early exits from working as intended.
**Action:** Wrap module script logic in asynchronous initialization functions (e.g., `async function init() { ... }`) to safely use early returns.
