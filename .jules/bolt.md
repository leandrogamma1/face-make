## 2026-05-21 - Profile Caching for MPA Performance
**Learning:** In Multi-Page Applications (MPA) using Supabase, every page load that requires authorization typically fetches the user profile from the database. This adds at least one round-trip time (RTT) to the initial render on every single page.
**Action:** Implement a session-based cache (sessionStorage) for the user profile. Validate the cache against the current session's `user_id` to ensure correctness, and aggressively invalidate it on any authentication state change (signUp, signIn, signOut).
