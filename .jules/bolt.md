# Bolt Journal ⚡

## 2025-05-15 - Profile Caching in Multi-Page Applications (MPAs)
**Learning:** In an MPA architecture, shared state like user profiles is often refetched on every page navigation because there is no persistent memory between page loads. This adds unnecessary network latency (at least 1 RTT) to every page transition.
**Action:** Use `sessionStorage` to cache the user profile after the first successful fetch. Always validate that the cached `user_id` matches the current session to prevent state leakage, and clear the cache on `signOut`. Wrap storage writes in `try-catch` to handle restricted browser environments.
