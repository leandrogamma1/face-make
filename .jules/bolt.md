# Bolt's Journal - Critical Learnings Only

## 2026-06-18 - Profile Caching Strategy
**Learning:** The application architecture calls `getMyProfile` from multiple modules (e.g., `guard.js` and page-specific scripts) during a single page load. Without caching, this triggers redundant Supabase requests for data that rarely changes during a session. Implementing `sessionStorage` caching with a `user_id` validation check ensures performance without compromising security.
**Action:** Always prefer caching authentication-related metadata (like roles/profiles) in the frontend for SPAs/MPAs using Supabase to reduce RTT.

## 2026-06-18 - Redundant Session Lookups
**Learning:** `guard.js` already retrieves the session to verify authentication, but then `getMyProfile` was being called without the session, causing another `getSession` call internally.
**Action:** Pass the retrieved session object down to profile/authorization functions to avoid redundant token decoding and validation.
