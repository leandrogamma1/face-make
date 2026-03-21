## 2024-05-22 - Client-side Profile Caching for MPA
**Learning:** In a multi-page application (MPA) using Supabase, every page load that requires authentication/authorization often triggers a redundant network request to fetch the user profile (e.g., via `requireRole`). This adds ~1 RTT of latency and database load per page navigation.
**Action:** Implement `sessionStorage` caching for the user profile in `js/auth.js`. Ensure the cache is validated against the current `user_id` from the session and cleared upon `signOut`. Wrap storage access in `try-catch` to handle quota/permission issues.
