## 2026-03-08 - [Profile Caching in MPA]
**Learning:** In Multi-Page Applications (MPA) where every protected route uses a guard to verify roles, redundant profile fetches from the database are a significant bottleneck.
**Action:** Always implement a lightweight client-side cache (like `sessionStorage`) for user profile/role data, ensuring it's validated against the session ID and cleared on logout.
