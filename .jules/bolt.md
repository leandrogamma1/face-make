## 2026-06-27 - User Profile Caching in MPA
**Learning:** In this multi-page application (MPA) architecture, `js/guard.js` and `js/dashboard.js` both invoke `getMyProfile` on every page load. Without caching, this results in at least one redundant Supabase database query per navigation, increasing TTI.
**Action:** Use `sessionStorage` to cache the user profile after the first successful fetch. Ensure the cache is cleared on `signOut` and wrap storage operations in `try-catch` to handle browser restrictions.
