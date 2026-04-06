## 2026-04-06 - Profile caching strategy
**Learning:** In a multi-page application (MPA) using Supabase, fetching the user profile on every page load via `requireRole` or `requireAuth` adds a significant network RTT bottleneck (~100-300ms depending on latency).
**Action:** Implement `sessionStorage` caching for the profile object, validating the cached `user_id` against the current session to ensure security and prevent stale data from previous users.
