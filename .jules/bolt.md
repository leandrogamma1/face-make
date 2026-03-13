# Bolt's Performance Journal ⚡

## 2026-03-13 - [Profile Caching with SessionStorage]
**Learning:** In a multi-page application (MPA) without a global state manager (like Redux or Pinia), user profile data (role, name) is frequently re-fetched on every page load to handle authorization (`requireRole`). This adds 100-300ms of network latency to every navigation.
**Action:** Use `sessionStorage` to cache profile data. It persists across refreshes and navigations but is naturally cleared when the tab is closed, providing a good balance between performance and security. Always validate the cached `user_id` against the current session and wrap storage access in `try-catch` to handle browser restrictions.
