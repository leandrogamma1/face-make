## 2026-04-13 - User Profile Caching
**Learning:** The application performs role-based access control on almost every page via `js/guard.js`, which calls `getMyProfile`. This results in at least one Supabase network request per page load, increasing TTI and consuming API quota.
**Action:** Implement `sessionStorage` caching for the user profile in `js/auth.js`. Always validate the cached `user_id` against the active session to prevent stale/incorrect data and clear the cache on `signOut`.
