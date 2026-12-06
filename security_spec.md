# Serene Hotel Islamabad — Firestore Security Specification

## 1. Data Invariants
1. **Owner-Bound Identity**: Every user profile (`/users/{userId}`), booking request (`/bookings/{bookingId}`), concierge inquiry (`/inquiries/{inquiryId}`), and guest review (`/reviews/{reviewId}`) must carry an immutable `uid`/`userId` matching `request.auth.uid`, written only by email-verified authenticated users (`request.auth.token.email_verified == true`).
2. **PII Isolation**: Email addresses, phone numbers, and private booking records are never publicly readable or listable. Only the owning guest may read or list their own `/bookings` and `/inquiries`, and only the owning guest may `get` their `/users/{userId}` document.
3. **Strict Temporal Integrity**: All `createdAt` and `updatedAt` timestamps must equal `request.time`. `createdAt` and `userId`/`uid` are immutable across updates.
4. **Terminal State Locking**: Once a booking request transitions to `status == 'cancelled'`, no subsequent client updates are permitted.
5. **Bounded Payloads & Strict Schemas**: Every document write requires exact key allowlists (`hasAll` + `hasOnly`), validated IDs (`^[a-zA-Z0-9_\-]+$`, max 128 chars), strict string lengths, and integer range bounds.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on Booking Create**: `{ userId: "other-uid", ... }` by `auth.uid = "user-a"` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Valid booking payload where `request.auth.token.email_verified == false` -> `PERMISSION_DENIED`.
3. **Shadow / Ghost Field Injection**: Valid booking payload plus `isConfirmedFree: true` -> `PERMISSION_DENIED`.
4. **Terminal State Bypass**: Updating `specialRequests` on a booking whose existing `status` is `'cancelled'` -> `PERMISSION_DENIED`.
5. **Price Tampering on Update**: Updating `pricePerNightPkr` or `estimatedTotalPkr` in an existing booking -> `PERMISSION_DENIED`.
6. **Client Timestamp Forgery**: Setting `createdAt` to a past timestamp instead of `request.time` -> `PERMISSION_DENIED`.
7. **ID Poisoning**: Creating `/bookings/<1500-char-id>` or `/bookings/bad$id` -> `PERMISSION_DENIED`.
8. **Cross-Tenant Booking List**: Listing `/bookings` without filtering `where('userId', '==', auth.uid)` -> `PERMISSION_DENIED`.
9. **Cross-Tenant Profile Read**: Reading `/users/other-uid` while signed in as `user-a` -> `PERMISSION_DENIED`.
10. **Blanket User List Scraping**: Attempting `list` on `/users` -> `PERMISSION_DENIED`.
11. **Invalid Room Enum**: Submitting `roomId: "penthouse-free"` -> `PERMISSION_DENIED`.
12. **PII Injection in Public Review**: Creating `/reviews/{id}` with an extra `email` field -> `PERMISSION_DENIED`.
