## 2026-07-02 - Profile Caching in Multi-Page Architecture
**Learning:** In a Vanilla JS Multi-Page Application (MPA), shared state doesn't persist across navigations. Authentication guards like `js/guard.js` fetch the user profile on every page load, creating redundant network RTTs and triggering Supabase retry logic unnecessarily.
**Action:** Use `sessionStorage` to cache session-scoped data like the user profile. This eliminates redundant network requests across navigations while ensuring data is cleared when the tab is closed or the user logs out.
