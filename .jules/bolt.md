## 2025-05-14 - [Profile Caching]
**Learning:** In applications where multiple pages are protected by role-based access control, fetching the user profile from the database on every page load can introduce significant latency and unnecessary database load. Since the user's role and profile data rarely change during a session, caching this information in `sessionStorage` provides a simple and effective performance boost.
**Action:** Implement `sessionStorage` for frequently accessed, session-static user data to reduce redundant API calls.
