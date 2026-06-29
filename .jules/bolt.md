# Bolt's Journal - Performance Insights

## 2026-06-29 - Profile Fetching Bottleneck
**Learning:** The `getMyProfile` function is called on almost every page load via `guard.js` to verify user roles. Since profiles are relatively static during a session, fetching them from Supabase every time adds unnecessary network latency (1 RTT) and increases database load.
**Action:** Implement `sessionStorage` caching for the user profile, keyed by `user_id`, to eliminate redundant network requests for the duration of the session.
