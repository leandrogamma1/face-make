## 2026-04-24 - Profile Caching in MPA
**Learning:** In a multi-page application (MPA) using Supabase, every page load typically triggers a profile fetch for authorization (via `requireRole`). Caching this in `sessionStorage` significantly reduces TTI by eliminating a network RTT.
**Action:** Always implement session-level caching for static user metadata that is required on every page load, ensuring cache invalidation on logout and session validation.
