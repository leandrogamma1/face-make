## 2026-06-12 - Profile Caching in Multi-Page Architecture
**Learning:** In this MPA architecture, every page load triggers 'guard.js' which calls 'getMyProfile'. Without caching, this adds at least 1 RTT (50-150ms) of latency to every single navigation, as the profile is fetched from Supabase every time.
**Action:** Use 'sessionStorage' to cache the profile for the duration of the session. Implement strict invalidation on sign-in/out and verify 'user_id' matches the current session to ensure security.
