## 2025-05-14 - Redundant Profile Fetching
**Learning:** The application architecture uses separate modules (`guard.js` for protection and page-specific scripts like `dashboard.js` for UI) that both require the user's profile. Since these are standard ESM imports, each page load was triggering at least two RTTs to fetch the same profile data from Supabase.
**Action:** Implemented a `sessionStorage` cache for the profile in `js/auth.js`. This ensures that subsequent calls to `getMyProfile` within the same session/page load are nearly instantaneous, reducing load times by ~1 RTT per call.
