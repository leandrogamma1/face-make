## 2025-01-24 - Cached Profile Retrieval
**Learning:** Frequent profile fetches across different pages (MPA structure) were causing redundant network requests. The existing `getMyProfile` implementation also had a retry mechanism that could exacerbate latency if the database was slow.
**Action:** Implemented `sessionStorage` caching in `js/auth.js` for `getMyProfile`. Added `user_id` validation to ensure cache integrity and `try-catch` blocks for storage safety. This pattern should be applied to other frequently accessed, relatively static user data.
