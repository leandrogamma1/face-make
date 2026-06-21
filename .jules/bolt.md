## 2026-06-21 - MPA Profile Caching
**Learning:** In this Multi-Page Application (MPA), the user profile is fetched on every page load via `requireRole` or `getMyProfile`, causing redundant network requests and increased Time to Interactive (TTI).
**Action:** Implement `sessionStorage` caching for profile data and pass existing session objects to avoid redundant `getSession` calls.
