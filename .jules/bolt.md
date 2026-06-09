## 2026-06-09 - Redundant Profile Fetching
**Learning:** The application architecture calls `getMyProfile` from `guard.js` and page-specific scripts on almost every page load. Since user profiles (roles, names) change infrequently during a session, querying Supabase every time introduces unnecessary latency (at least 1 RTT per page).
**Action:** Implement `sessionStorage` caching for the profile in `js/auth.js`. Invalidate the cache on `signIn`, `signUp`, and `signOut`. Validate the cached `user_id` against the current session to ensure security.
