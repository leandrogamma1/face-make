## 2025-05-15 - Optimizing image processing with Blob URLs
**Learning:** Using `FileReader.readAsDataURL` on large binary files like images creates significant memory overhead by stringifying the data into Base64 (increasing memory usage by ~33%). `URL.createObjectURL` provides a lightweight, synchronous reference that avoids this conversion entirely.
**Action:** Always prefer `URL.createObjectURL` over `FileReader.readAsDataURL` for temporary image processing, ensuring `URL.revokeObjectURL` is called to prevent memory leaks once the data is no longer needed.
