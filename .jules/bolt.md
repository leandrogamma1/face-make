## 2026-06-20 - Optimization of Client List Search and Rendering
**Learning:** Browser ESM modules (e.g., `<script type="module">`) strictly prohibit top-level early returns. Using `if (!auth) return;` at the top level causes an "Illegal return statement" syntax error in the browser, even if it works in some Node.js environments.
**Action:** Always wrap module-level script logic in an `async function init() { ... }` block to safely use early returns for authentication guards and other control flows.
