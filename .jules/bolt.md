## 2025-05-15 - Redundant Profile Fetches in MPA
**Learning:** The application architecture (MPA) frequently calls `getMyProfile` from both `guard.js` (authorization) and page-specific scripts during a single page load. Without caching, this results in at least 2 redundant Supabase RTTs per navigation.
**Action:** Implement `sessionStorage` caching for user profile data with `user_id` validation to eliminate redundant network requests across navigation and page-level modules.
