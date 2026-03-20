## 2025-05-15 - Profile Caching and Schema Consistency
**Learning:** The `public.profiles` table uses `user_id` (UUID) as its primary key instead of the standard `id`. Validation logic for cached data must use this field to remain consistent with the database schema and session object.
**Action:** Always verify primary key names in `sql-completa.sql` before implementing caching or lookup logic to avoid property mismatch bugs.
