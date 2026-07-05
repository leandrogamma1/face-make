## 2026-07-05 - Profile Caching in sessionStorage
**Learning:** User profiles were being fetched repeatedly on every page load and guard check, causing redundant Supabase queries. Since profiles rarely change during a session, they are ideal candidates for `sessionStorage` caching.
**Action:** Implement `sessionStorage` caching in `getMyProfile` and clear it in `signOut`. This reduces Supabase network requests by 1-2 per page load.
