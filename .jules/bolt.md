## 2024-05-24 - Profile Caching Property Mismatch
**Learning:** Initial cache validation used `profile.user_id`, which is consistent with the `public.profiles` schema where the primary key is `user_id` (UUID), matching `auth.users.id`. The code review correctly highlighted the importance of property consistency between the SQL schema and JavaScript cache objects.
**Action:** Always verify property names against the latest SQL schema definitions (e.g., `sql-completa.sql`) before implementing caching layers.

## 2024-05-24 - Safety in Storage Operations
**Learning:** Browser storage (`sessionStorage`/`localStorage`) can throw exceptions in private modes or when quotas are exceeded.
**Action:** Always wrap `setItem` and `getItem` (if parsing) in `try-catch` blocks to prevent application crashes.
