## 2026-05-17 - Profile Caching in MPA
**Learning:** In a Multi-Page Application (MPA) without a global state manager (like Redux/Vuex), authentication guards that run on every page load can cause significant network overhead if they fetch user profile data repeatedly.
**Action:** Use `sessionStorage` to cache the user profile for the duration of the browser session. Ensure cache invalidation on login, signup, and logout using `try...finally` blocks, and validate the cached data against the current session's `user_id` to prevent stale data or security issues.
