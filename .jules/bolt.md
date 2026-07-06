## 2025-05-14 - Profile Caching in sessionStorage
**Learning:** User profile data was being fetched from Supabase on every protected page load via `guard.js`, leading to redundant network round-trips. Since profiles are static during most sessions, `sessionStorage` provides an ideal per-tab cache.
**Action:** Always consider caching session-scoped, read-heavy metadata like user roles and profiles to improve perceived TTI and reduce database load.
