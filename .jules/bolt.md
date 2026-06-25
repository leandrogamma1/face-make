# Bolt ⚡ Performance Journal

## 2025-05-15 - User Profile Caching and Session Reuse
**Learning:** In this Vanilla JS MPA architecture, `getMyProfile` was a hotspot called by both `guard.js` (for authorization) and `dashboard.js` (for UI). Each call triggered an unnecessary `getSession` check and a Supabase DB query. Since user profiles (roles, names) change rarely during a session, `sessionStorage` is an ideal local cache to eliminate redundant RTTs.
**Action:** Use `sessionStorage` for frequently accessed read-only data and ensure all authentication-related functions (login/logout/signup) explicitly invalidate this cache to prevent stale data. Pass existing session objects to profile-fetching functions to avoid redundant auth-state checks.
