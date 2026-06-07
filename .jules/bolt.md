## 2025-05-22 - Profile Caching in js/auth.js
**Learning:** The application architecture makes frequent calls to `getMyProfile` from multiple modules (e.g., `guard.js` and page-specific scripts) during a single page load. Caching this data in `sessionStorage` significantly reduces redundant Supabase requests.
**Action:** Use `sessionStorage` for data that is immutable during a session, ensuring robust invalidation during auth state changes (signIn/signOut).
