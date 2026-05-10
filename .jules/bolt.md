## 2025-05-22 - Reliable Session-based Profile Caching
**Learning:** Using `finally` blocks in authentication methods (`signIn`, `signOut`) ensures the profile cache is invalidated even if the network request fails or throws an error, preventing stale session data from persisting in `sessionStorage`. Validating the cached `user_id` against the current session is a critical safety check for this pattern.
**Action:** Always use `finally` for side-effect cleanup (like cache clearing) in authentication flows to guarantee consistency.
