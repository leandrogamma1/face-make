## 2025-05-15 - Profile Caching for RTT Reduction
**Learning:** The application performs redundant profile lookups on every route transition through `requireRole`. By caching the profile in `sessionStorage` and passing the already-fetched session object, we can eliminate 1 database RTT and 1 redundant `getSession` call per page load.
**Action:** Use `sessionStorage` with a `user_id` validation check to cache session-long user data, and ensure authentication guards propagate session objects to child functions.
