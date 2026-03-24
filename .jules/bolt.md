## 2025-05-22 - Profile Caching in Multi-Page Applications (MPA)
**Learning:** In an MPA architecture where `guard.js` or `auth.js` is imported on every page, fetching the user profile from the database causes unnecessary network latency (~1 RTT) per page load. Since user profiles (roles, names) change infrequently, they are perfect candidates for `sessionStorage`.
**Action:** Implement `sessionStorage` caching for `getMyProfile` with validation against the current `user_id` to prevent session leakage or stale data.
