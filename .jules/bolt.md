## 2026-05-15 - User Profile Caching
**Learning:** The application's `guard.js` calls `getMyProfile` on every protected page load. Since user profiles (roles, names) change infrequently, fetching this from Supabase every time adds unnecessary RTT and DB load.
**Action:** Implement `sessionStorage` caching in `js/auth.js` with proper invalidation on sign-in/out/up to eliminate redundant network requests.
