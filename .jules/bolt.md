## 2026-05-19 - Session-long Profile Caching
**Learning:** In a multi-page application (MPA) using Supabase, every page transition often triggers a profile fetch to check roles/permissions. This adds ~100ms of RTT latency to every page load.
**Action:** Use `sessionStorage` to cache the user profile after the first fetch. Validate the cache against the current `session.user.id` and ensure invalidation on `signIn`, `signUp`, and `signOut` using `try...finally`.
