# BOLT JOURNAL - CRITICAL LEARNINGS ONLY

## 2025-05-15 - Profile Caching Strategy
**Learning:** The application architecture calls `getMyProfile` from multiple modules (e.g., `guard.js` and page-specific scripts) during a single page load. Since the profile rarely changes during a session, a session-level cache significantly reduces redundant Supabase requests.
**Action:** Use `sessionStorage` for profile caching, ensuring cache invalidation on `signIn`, `signUp`, and `signOut` using `try...finally` blocks.
