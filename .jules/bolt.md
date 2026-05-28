## 2025-05-15 - Profile Caching Optimization
**Learning:** Multiple pages and auth guards (e.g., `guard.js`) frequently call `getMyProfile` on every page load. In a multi-page application (MPA) without a global state manager, this results in redundant Supabase requests (RTT) to the `profiles` table even if the user session hasn't changed.
**Action:** Implement a lightweight caching layer using `sessionStorage` in the `auth.js` module. This ensures that the profile is fetched from the database only once per session or until an explicit auth event (login/logout/signup) clears the cache.
