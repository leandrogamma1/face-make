## 2025-05-14 - Redundant Profile Fetching in MPAs
**Learning:** In Multi-Page Applications (MPAs) or apps without global state management (like this Vanilla JS project), route guards and page-specific scripts often redundantly fetch the same user profile from the database. This adds at least 1 RTT per page load.
**Action:** Implement profile caching in `sessionStorage` with automatic invalidation on auth state changes (login/logout) and pass already-fetched sessions to profile retrieval functions to avoid redundant token checks.
