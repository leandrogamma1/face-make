## 2024-05-22 - [Profile Caching in sessionStorage]
**Learning:** In this MPA architecture, `getMyProfile` is called on every protected page load via `requireRole`. This leads to redundant database queries. Caching the profile in `sessionStorage` significantly reduces latency and database load.
**Action:** Always implement a caching layer for static or slow-changing session-bound data like user profiles to optimize MPA navigation. Ensure the cache is keyed or validated by `user_id` and cleared on logout.
