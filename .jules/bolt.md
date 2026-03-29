## 2025-05-14 - Profile Caching with Identity Validation
**Learning:** Caching user profiles in `sessionStorage` significantly reduces redundant RTTs on multi-page applications using Supabase. However, simple caching can lead to data leakage if a different user logs in or if the session changes without a full page reload/clearance.
**Action:** Always validate the cached `profile.user_id` against the current `session.user.id` before returning the cached value. Clear the cache explicitly during the `signOut` flow before the network call.
