# Bolt's Journal ⚡

## 2025-05-15 - Redundant Profile Fetching
**Learning:** The application fetches the user profile on every page load and inside route guards (sometimes multiple times). This adds ~1 RTT per page transition, slowing down navigation.
**Action:** Implement a `sessionStorage` cache for the profile in `js/auth.js`. This cache must be validated against the current `user_id` from the session to prevent stale data between logins and cleared on `signOut`.
