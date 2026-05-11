## 2025-01-24 - Profile Caching & Schema Consistency
**Learning:** The `public.profiles` table uses `user_id` (UUID) as its primary key to link directly with `auth.users`, rather than a generic `id` column. Implementing client-side caching requires strict adherence to this naming convention for both database queries and cache validation checks to prevent silent cache misses.
**Action:** Always cross-reference the database schema (e.g., `Sql-1.md`) when implementing caching or data retrieval layers for core entities like `profiles` or `clientes`.
