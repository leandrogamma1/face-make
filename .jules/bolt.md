## 2025-05-15 - Profile Caching in sessionStorage
**Learning:** Caching user profile data in `sessionStorage` significantly reduces network latency by ~1 RTT per page load, especially in multi-page applications (MPA) where every protected route checks permissions. Validating the cached `user_id` against the current session is a critical safety measure to prevent data leakage between sessions if storage isn't cleared.
**Action:** Always implement session-based caching for high-frequency profile/metadata lookups, ensuring strict `user_id` validation and `signOut` invalidation.

## 2025-05-15 - Safety with Web Storage
**Learning:** Browser storage APIs like `sessionStorage` and `localStorage` can throw exceptions if quotas are exceeded or if the user is in a restrictive private browsing mode.
**Action:** Always wrap storage `setItem` and `getItem` calls in `try-catch` blocks to prevent application crashes.
