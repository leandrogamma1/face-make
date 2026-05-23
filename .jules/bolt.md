## 2026-05-23 - Profile Caching for MPA Performance

**Learning:** In a multi-page application (MPA) using an external backend like Supabase, fetching user profile data on every page load via a security guard (e.g., `guard.js`) introduces a consistent 100-300ms latency penalty. Implementing session-based caching using `sessionStorage` in the auth module can eliminate this penalty for all subsequent navigations.

**Action:** Always check for opportunities to cache read-only or slow-changing session data (like user profiles or app settings) in `sessionStorage` or `localStorage` to improve perceived performance in MPAs. Ensure robust cache invalidation during login/logout/signup using `try...finally` blocks.
