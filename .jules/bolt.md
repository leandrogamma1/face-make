## 2025-03-24 - Profiles table uses user_id instead of id
**Learning:** The `public.profiles` table uses `user_id` as its primary key, while other tables like `clientes` use `id`. This is inconsistent across the schema.
**Action:** Always verify primary key names in `sql-completa.sql` before writing Supabase queries or cache validation logic.
