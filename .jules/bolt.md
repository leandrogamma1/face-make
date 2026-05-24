## 2026-05-24 - Implement Profile Caching
**Learning:** Calling `getMyProfile` on every page load via `guard.js` creates a redundant RTT bottleneck. Centralizing this in `auth.js` with `sessionStorage` caching significantly reduces network overhead.
**Action:** Always check for high-frequency database reads that can be safely cached for the duration of a session.
