## 2025-05-15 - [Profile Caching in MPA]
**Learning:** In a Multi-Page Application (MPA) architecture, fetching user profile/roles from the database on every page load (via `guard.js`) introduces significant cumulative latency (1 RTT per load).
**Action:** Use `sessionStorage` to cache the profile for the duration of the session. Ensure cache invalidation on `signOut` and validate `user_id` to prevent data leakage between sessions.
