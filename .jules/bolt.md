# Bolt's Journal ⚡

## 2025-05-15 - [Strategy] Profile Caching in sessionStorage

**Problem:**
The application uses `requireRole` in `guard.js` for most pages, which in turn calls `getMyProfile` in `js/auth.js`. This results in a mandatory network request to the `profiles` table on every protected page load, adding significant latency (1 RTT) and increasing database load.

**Optimization:**
Implement client-side caching of the user profile in `sessionStorage`.

**Expected Impact:**
- Eliminates 1 network request per page load for all pages after the initial one.
- Reduces Time to Interactive (TTI) for protected pages by ~50-200ms (depending on network conditions).
- Reduces load on the Supabase database.

**Measurement:**
- Initial page load: 1 network request to `profiles` table.
- Subsequent page loads: 0 network requests to `profiles` table.

**Action:**
- Add `PROFILE_CACHE_KEY` to `js/auth.js`.
- Modify `getMyProfile` to check and set the cache.
- Modify `signOut` to clear the cache.
## 2025-05-15 - [Baseline] Overhead Documented
**Learning:** Current implementation of `getMyProfile` performs a network request to the `profiles` table on every protected page load (via `guard.js`).
**Action:** Implement `sessionStorage` caching to reduce network latency by 1 RTT per page load.
## 2025-05-15 - [Impact] 1 Network RTT Saved
**Learning:** Implementation of `sessionStorage` caching successfully eliminates one mandatory network request to the `profiles` table for every page navigation after the initial load.
**Action:** Record this as a standard pattern for multi-page applications using Supabase/RLS for session management.
