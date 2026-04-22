## 2025-05-14 - Profile Retrieval Bottleneck in MPA
**Learning:** In this Vanilla JS Multi-Page Application (MPA), `js/guard.js` calls `getMyProfile` on every page load to enforce role-based access control. Since each page is a full reload, this creates a recurring network RTT bottleneck.
**Action:** Use `sessionStorage` to cache the profile data for the duration of the session, reducing subsequent page load times by ~1 RTT. Ensure the cache is cleared on `signOut`.
