## 2025-05-14 - Profile Caching Strategy
**Learning:** The application frequently calls `getMyProfile` (often via `guard.js` and page-specific scripts) during a single page load. Implementing a session-long cache for the profile data reduces redundant Supabase RTTs.
**Action:** Use `sessionStorage` with the key `sb-profile-cache` to store the profile. Ensure cache invalidation on sign-in, sign-up, and sign-out. Validate `user_id` consistency to prevent data leakage.
