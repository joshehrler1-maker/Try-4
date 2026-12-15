# Grand Prix multiplayer smoothing — December 14, 2026

Fixed guest snapshot handoff. Previously each packet restarted interpolation from the previous authoritative frame, even when the previous blend had not reached it. Packet arrivals could therefore cause visible position jumps. Guest rendering now starts a new blend from the currently displayed kart poses. Blend duration follows the host simulation interval, bounded to 32–120 ms. Course changes reset the blend; existing respawn/rail guards remain. Host physics and authoritative collision state are unchanged.

## Verification

- Full runtime JavaScript syntax passed.
- `node tests/gp-network-blend.cjs assets/gp.js` passes isolated current-source tests for mid-blend continuity, 16/48/70/32/100/48 ms arrival gaps, convergence, span bounds, course transition reset, respawn snapping and rail interpolation.
- Re-ran these checks against downloaded live runtime, also passing.
- Live runtime Git blob exactly matches `c0d87fc41966e5cda42b7840a4c4c0daede7c998`.
- Live HTML and cloud Chrome script DOM reference `assets/gp.js?v=net-blend-af6095a2`.
- Live private host room opened. Second cloud-browser racer attempted to join and eventually showed `Room unavailable or disconnected. Retry or play solo.` Host room was closed and guest test tab removed afterward.
- No completed two-player race, reconnect, twelve-player load test, physical phone test, measured FPS improvement, or real-world smoothness guarantee. Connection timeout cause was not established. Existing direct PeerJS connections use STUN without a TURN relay, so restricted networks remain a limitation; this run did not add any paid service.

## Commits and rollback

- Runtime `af6095a2e6bfeafe36dfddef9a76b5763658e2ef`.
- HTML publish `2e9e5ff5f7e90944a95b02cdd5ce10cad217d359`.
- Regression test `4aa11b32cb6cd2455b1dffeb533b6513a98f4a41`.
- Prior runtime blob `f1d93881234fef3ade4911fcd8c05c1ab8c9343b`. Retrieve the parent of the runtime commit to roll back; preserve other sessions' later edits.

Next verification should use two successfully connected devices to assess steering, item effects, loops, race transitions, reconnects and long-running frame stability. The automated tests cover interpolation logic only. Cost: $0.
