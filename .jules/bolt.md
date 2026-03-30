# BOLT'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2024-05-24 - Profile Caching in SessionStorage
**Learning:** In a multi-page application (MPA) using Supabase, calling `getMyProfile` on every page load via `requireRole` or `requireAuth` introduces an unnecessary network round-trip (RTT) and increases time-to-interactive (TTI). Caching the profile in `sessionStorage` after the first fetch significantly improves subsequent page loads.
**Action:** Always implement local caching for frequently accessed, slow-changing user data like profiles. Ensure cache validation (matching `user_id`) and cleanup (during `signOut`).
