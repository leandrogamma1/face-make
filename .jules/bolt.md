## 2025-05-14 - Primary Key for profiles is user_id
**Learning:** The `public.profiles` table uses `user_id` (UUID) as its primary key, not `id`. This is consistent across the schema and Supabase queries.
**Action:** Always use `user_id` when querying or validating profile data to avoid `undefined` mismatches.
