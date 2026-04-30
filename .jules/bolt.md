## 2025-01-24 - Profile Caching Bottleneck

**Learning:** The application calls `getMyProfile` (via `requireRole` in `js/guard.js`) on every protected page load. Since the profile data rarely changes during a session, this results in at least one redundant network request per page transition.

**Action:** Implement `sessionStorage` caching for the user profile in `js/auth.js`. This reduces network latency by ~1 RTT per page load. The implementation must validate the cached `user_id` against the current session to ensure correctness across user switches.
