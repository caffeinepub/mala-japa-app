# Specification

## Summary
**Goal:** Fix performance and reliability issues in the prayer counter system to ensure fast, responsive, and consistent counting.

**Planned changes:**
- Implement optimistic UI updates so counter increments instantly on tap
- Add debouncing/throttling to handle rapid taps efficiently without overwhelming backend
- Optimize backend incrementPrayerCount function to reduce latency under 50ms
- Add error handling and rollback mechanism if backend mutations fail
- Ensure all taps are registered and no counts are lost during rapid counting

**User-visible outcome:** Users can tap the prayer counter button and see immediate visual feedback with counts incrementing instantly, with reliable counting that works consistently even during rapid tapping sessions.
