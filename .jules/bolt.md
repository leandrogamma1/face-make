## 2026-06-24 - Profile Caching and Session Reuse
**Learning:** Redundant database calls for user profiles and session retrieval were adding unnecessary latency (at least one RTT per page load and guard check). Using `sessionStorage` for the profile and passing the `session` object between functions eliminates these bottlenecks.
**Action:** Always check if a session or profile can be passed as a parameter before fetching it again, and use `sessionStorage` for relatively static user data that is frequently accessed across different pages of the MPA.
