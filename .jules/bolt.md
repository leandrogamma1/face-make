## 2025-05-14 - Session-long Profile Caching
**Learning:** Profile retrieval is a frequent operation due to the `requireRole` guard on almost every page. Caching this in `sessionStorage` eliminates a database RTT on every page load.
**Action:** Use `sessionStorage` for session-scoped metadata like user profiles, ensuring cache invalidation on auth state changes (login/logout). Ensure property names match the database schema (e.g., `user_id` vs `id`).
