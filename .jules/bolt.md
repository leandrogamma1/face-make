## 2026-05-20 - Profile Caching and Storage Quotas
**Learning:** When implementing session-based caching using `sessionStorage`, it is critical to wrap `setItem` calls in `try-catch` blocks. In shared or restricted environments, storage quotas can be exceeded or blocked, which would otherwise throw a fatal error and break the authentication flow.
**Action:** Always use `try-catch` when writing to `sessionStorage` or `localStorage` to ensure application resilience.
