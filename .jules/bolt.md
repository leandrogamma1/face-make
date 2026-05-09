## 2025-05-14 - Reliability Pattern for Auth Caching
**Learning:** When implementing session-long caching for user profiles, using `finally` blocks in `signIn`, `signUp`, and `signOut` is critical to ensure cache invalidation. This prevents stale or incorrect session data from persisting in `sessionStorage` even if the network request fails or the application state changes unexpectedly.
**Action:** Always wrap auth state changes in try-finally blocks to manage side-effect caches like profile data.
