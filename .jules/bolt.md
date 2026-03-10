## 2026-03-10 - [User Profile Caching]
**Learning:** Profile data was being refetched from Supabase on every protected page load (via guard.js), causing unnecessary network RTT and increased TTI.
**Action:** Implement sessionStorage caching for the profile in `getMyProfile` with session validation and error handling for storage writes. Clear cache on signOut.
