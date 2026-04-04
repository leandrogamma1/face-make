## 2025-05-15 - User Profile Caching in sessionStorage
**Learning:** The application frequently calls `getMyProfile` on almost every protected page load via `requireRole` in `js/guard.js`. This results in redundant network requests to the Supabase `profiles` table.
**Action:** Implement `sessionStorage` caching for the user profile, validating the cached `user_id` against the current session to ensure correctness. This reduces network latency by ~1 RTT per page load.
