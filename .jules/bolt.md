## 2024-07-04 - Profile Caching Optimization
**Learning:** Redundant calls to `getMyProfile` on every protected page load created unnecessary network RTTs. Using `sessionStorage` reduces these to a single fetch per session.
**Action:** Always consider session-level caching for static/semi-static user data that is required for authorization on every page load. Ensure cache invalidation on logout.
