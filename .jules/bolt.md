# Bolt's Journal

## 2025-05-15 - Profile Caching and Schema Consistency
**Learning:** In this codebase, the `profiles` table uses `user_id` as its primary key, not `id`. This is atypical and can lead to bugs if assuming standard conventions during caching or data mapping.
**Action:** Always verify the column names in `sql-completa.sql` before implementing data-related optimizations to ensure property access matches the database schema.
