## 2024-05-24 - Profile Caching Strategy
**Learning:** Redundant network requests for user profiles on every page load (via `guard.js`) significantly increase Time-to-Interactive (TTI) for authenticated users.
**Action:** Implement `sessionStorage` caching for user profiles, ensuring the cache is validated against the current `user_id` from the auth session to prevent data leakage between sessions. Always clear the cache during `signOut` before calling the network provider. Wrap storage access in `try-catch` to handle browser-specific restrictions.
