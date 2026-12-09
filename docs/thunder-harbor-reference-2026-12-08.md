# Thunder Harbor reference verification — December 8, 2026

Source read: Yacht Club Games, Shovel Knight: Shovel of Hope instruction manual.
https://old.yachtclubgames.com/instruction-manual/

Verified behavior
- Down while airborne invokes Shovel Drop.
- The world map connects areas through paths that can be blocked by enemies or doors.
- Stage bosses have their own health display.
- Some encounters reset when leaving and returning to a screen.
- Secret passages and tool-dependent traversal supplement the main route.

Implementation review priorities
1. Compare Thunder Harbor's Down input with its current technique button and retain accessible touch activation.
2. Test bounce sequences, including landing surfaces, consecutive enemies and cancellation.
3. Distinguish original screen-sized encounters from the current long corridor.
4. Design an original harbor route graph with gates and side rewards.
5. Preserve the current source and Baron finale while testing any new route.

The manual does not establish a complete level count or exact platform dimensions. Those remain unverified. This evidence concerns Shovel of Hope; Shovel Knight Dig has different automatic drop controls and must not be used interchangeably.

No gameplay changed by this checkpoint. All 25 games still require verified counterpart coverage and actual stage play.
