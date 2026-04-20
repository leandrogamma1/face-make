## 2025-05-15 - User Profile Caching in sessionStorage
**Learning:** Profile retrieval via 'getMyProfile' occurs on every protected page load (via 'requireRole'). Caching this data in 'sessionStorage' eliminates one network RTT (~50-200ms) per page transition. Session-specific validation (checking cached user_id against current session) is critical to prevent stale data between different logins in the same browser.
**Action:** Always wrap sessionStorage/localStorage writes in try-catch to handle quota issues and include cache invalidation in logout flows.
