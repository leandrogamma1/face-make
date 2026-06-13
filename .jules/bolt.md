# Bolt's Journal - Critical Learnings

## 2025-05-15 - Initial Audit
**Learning:** The application uses Vanilla JS and Supabase. Several opportunities for performance improvement exist: DOM manipulation optimization in `cliente_lista.html`, and missing database indexes.
**Action:** Focus on implementing one measurable improvement, starting with either DOM optimization or indexing.

## 2025-05-15 - Profile Caching implementation
**Learning:** The application architecture calls `getMyProfile` from multiple modules on a single page load (e.g., `guard.js` and page-specific scripts), resulting in redundant Supabase requests. Caching the profile in `sessionStorage` with a validation check against the session's `user.id` provides a safe and effective performance boost (~1 RTT per page load).
**Action:** Always wrap `sessionStorage` and `localStorage` access in `try-catch` blocks and environment checks (`typeof window !== 'undefined'`) to ensure robustness in varied browser environments.
