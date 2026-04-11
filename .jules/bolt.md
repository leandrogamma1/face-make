## 2026-04-11 - User Profile Caching in MPA
**Learning:** In a Multi-Page Application (MPA) without a global state manager, common data like the user profile is often re-fetched on every page load via middleware/guards. This adds ~1 RTT of latency to every navigation.
**Action:** Use `sessionStorage` to cache the user profile across page loads, ensuring the cache is validated against the current `user_id` and cleared on sign-out.
