## 2026-03-26 - User Profile Caching in MPA
**Learning:** In a multi-page application (MPA) using Supabase, fetching the user profile on every page load via `requireRole` introduces redundant network latency. Since profile data (role, name) is relatively static, it's an ideal candidate for `sessionStorage` caching.
**Action:** Use `sessionStorage` to cache profile data, always validating the `user_id` against the current session to ensure data integrity across multi-tab or multi-account scenarios.
