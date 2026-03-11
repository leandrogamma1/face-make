# Bolt Journal ⚡

## 2025-05-15 - Redundant Profile Fetches
**Learning:** The application uses `requireRole` on protected pages, which calls `getMyProfile`. Since `getMyProfile` performs a Supabase query every time, every page navigation triggers an unnecessary network request for data that rarely changes during a session.
**Action:** Implement a `sessionStorage` cache for the user profile, ensuring it's validated against the current `user_id` and cleared on sign-out.
