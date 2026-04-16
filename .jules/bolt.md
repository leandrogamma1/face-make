## 2025-05-14 - Profile Caching Strategy
**Learning:** In this multi-page application, every page load triggers a profile check via `requireRole` or `requireAuth`, leading to redundant Supabase network requests. Since profile data is static during a session (no update logic in JS), caching it in `sessionStorage` is safe and significantly reduces TTI.
**Action:** Always wrap `sessionStorage.setItem` in `try-catch` to avoid crashes in private browsing or quota-exceeded scenarios, and always validate the cached `user_id` against the current session to prevent data leakage.
