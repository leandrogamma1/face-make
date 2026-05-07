## 2025-01-24 - Profile Caching in SessionStorage
**Learning:** Profile data is requested on almost every protected page load. Centralizing this in `getMyProfile` with a `sessionStorage` cache significantly reduces RTT.
**Action:** Use `sessionStorage` for frequently accessed, rarely changed user data. Always validate `user_id` against the current session to prevent cross-account leaks.
