## 2026-03-25 - Profile Caching in sessionStorage
**Learning:** In a multi-page application (MPA) using client-side routing guards, the user profile is fetched on every page load to verify roles. This adds a redundant network RTT to every navigation.
**Action:** Implement `sessionStorage` caching for the user profile, ensuring validation against the current `user_id` and clearing the cache on logout. Always wrap `setItem` in `try-catch` to handle quota/privacy issues.
