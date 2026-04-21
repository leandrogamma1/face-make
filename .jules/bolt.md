## 2025-05-14 - Redundant Profile Fetches via js/guard.js
**Learning:** The `requireRole` and `requireAuth` guards in `js/guard.js` were triggering a Supabase network request for the user profile on every single page load, even though the profile rarely changes during a session.
**Action:** Implemented a `sessionStorage` cache for the user profile in `js/auth.js` with `user_id` validation to eliminate these redundant RTTs while maintaining security.
