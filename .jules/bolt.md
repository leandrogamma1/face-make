## 2025-05-15 - Profile table primary key is user_id
**Learning:** The `public.profiles` table uses `user_id` as its primary key (referencing `auth.users.id`), not a generic `id` column.
**Action:** Always use `user_id` when querying or validating profile data in this codebase to ensure consistency with the database schema and RLS policies.
