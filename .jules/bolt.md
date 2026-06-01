## 2026-06-01 - Profile Caching in MPA Architecture
**Learning:** In a multi-page application (MPA) without a centralized state manager, authentication guards () executed on every page load can cause significant latency if they perform network requests for profile data each time.
**Action:** Use `sessionStorage` to cache the user profile after the first fetch, ensuring cache invalidation on sign-in/sign-up/sign-out. This reduces page load time by 1 RTT (round-trip time) for all subsequent navigations.
## 2026-06-01 - Profile Caching in MPA Architecture
**Learning:** In a multi-page application (MPA) without a centralized state manager, authentication guards executed on every page load can cause significant latency if they perform network requests for profile data each time.
**Action:** Use sessionStorage to cache the user profile after the first fetch, ensuring cache invalidation on sign-in/sign-up/sign-out. This reduces page load time by 1 RTT (round-trip time) for all subsequent navigations.
