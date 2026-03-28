## 2025-05-14 - User Profile Caching
**Learning:** The `public.profiles` table uses `user_id` as its primary key (linked to `auth.users.id`), not a standard `id` column. This affects how records are queried and how cache validation must be performed.
**Action:** Always verify the schema in `sql-completa.sql` or `Sql-1.md` before implementing caching or queries, as standard naming conventions (like `id`) may not apply.
