## 2025-05-14 - User Profile Caching
**Learning:** Redundant network requests to the 'profiles' table on every page navigation (via guard.js) increase TTI and network overhead. Using sessionStorage to cache the profile for the duration of the session provides a significant speed boost for subsequent page loads.
**Action:** Use sessionStorage to cache authentication-related metadata that doesn't change frequently during a session.
