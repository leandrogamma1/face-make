## 2026-06-05 - [Caching Profile Data]
**Learning:** The application frequently calls `getMyProfile` (via `guard.js`) on every protected page load. Since the profile data rarely changes within a session, fetching it from Supabase every time introduces unnecessary latency.
**Action:** Implement `sessionStorage` caching for profile data in `js/auth.js`, ensuring the cache is cleared on login/logout/signup and validated against the current `user_id`.
