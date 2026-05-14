## 2026-05-14 - HTML-Embedded JS Syntax and Guard Bypassing
**Learning:** `node -c` does not verify the syntax of JavaScript embedded within `<script>` tags in `.html` files. Furthermore, ESM-based guards (like `guard.js`) block page execution in Playwright unless sessions are mocked.
**Action:** Use Playwright with `page.add_init_script` to inject mock auth data and verify UI responsiveness manually or via screenshots for HTML-embedded logic.
