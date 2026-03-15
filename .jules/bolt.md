## 2025-05-14 - [Profile RTT Bottleneck]
**Learning:** The application performs a profile fetch (`getMyProfile`) on almost every page transition via `requireAuth` or `requireRole`. In an MPA (Multi-Page Application) architecture, this introduces a recurring network round-trip time (RTT) bottleneck that delays Time to Interactive (TTI).
**Action:** Use `sessionStorage` to cache the user profile. This eliminates redundant Supabase requests during a session. Ensure cache invalidation during `signOut` and validate the cached `user_id` against the current session to maintain security.
