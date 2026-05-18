## 2026-05-18 - Profile Caching in Multi-Page Application
**Learning:** In this MPA architecture, `getMyProfile` was called on every navigation via `guard.js`. This function included a retry loop (up to 1.5s) to account for database triggers. Caching the profile in `sessionStorage` (validated by `user_id`) eliminates both the network RTT and the potential polling delay.
**Action:** Always look for centralized authentication/profile fetchers in MPAs and implement session-scoped caching to improve TTI across page navigations.
