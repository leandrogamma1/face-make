## 2025-05-15 - Redundant Profile Requests and Inefficient DOM Updates
**Learning:** The application uses `getMyProfile` on almost every page (via `guard.js`), leading to at least one unnecessary RTT per page load. Additionally, the client list re-renders the entire DOM tree on every search input, causing performance degradation as the list grows.
**Action:** Implement `sessionStorage` caching for profile data and use `DocumentFragment` with debouncing for list rendering.
