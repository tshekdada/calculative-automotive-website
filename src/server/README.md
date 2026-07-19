# Server application layer

This directory will contain server-only orchestration shared by route handlers
and Server Actions. Infrastructure clients must be initialized lazily inside
getter functions so builds do not require production credentials.

Authorization, validation, rate limits, and audit logging are enforced here or
at a deeper domain boundary—not solely in Next.js proxy code.
