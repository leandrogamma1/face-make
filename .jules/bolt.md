## 2026-04-25 - Profile Caching in sessionStorage
**Learning:** `getMyProfile` is called via `requireRole` or `requireAuth` on almost every protected page navigation, leading to a redundant network request (at least 1 RTT) per page load. Since user profile data like `role` and `nome` rarely changes during a session, this results in unnecessary latency.
**Action:** Implement `sessionStorage` caching in `js/auth.js`. The cache must be validated against the current session's `user_id` to prevent cross-account data leakage and must be cleared during `signOut`.
