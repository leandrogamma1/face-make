## 2025-05-15 - Profile Creation Latency
**Learning:** Post-signup, there is a measurable delay (up to 1.5s) between the creation of an `auth.user` and the corresponding `public.profiles` record via database triggers. Direct access to the profile immediately after redirecting to the dashboard often results in 404/Null errors.
**Action:** The `getMyProfile` function implements a retry mechanism (6 attempts, 250ms delay) to handle this latency. When implementing caching, we must ensure we only cache successful results and allow for manual/automatic cache invalidation during the signup/signin flow to avoid stale "not found" states.

## 2025-05-15 - Session-based Profile Caching
**Learning:** Using `sessionStorage` for profile data reduces network overhead by ~1 RTT per page load in a Multi-Page Application (MPA) structure.
**Action:** Implemented cache-aside pattern in `getMyProfile` with validation against `session.user.id` to ensure data integrity.
