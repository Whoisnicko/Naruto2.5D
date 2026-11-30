# Performance regression audit — 9A.6.D-QA / 30 November 2026

User reports historical 90–100 FPS, then 25–30 FPS during HD review, then 40 FPS after rollback. User rejects repeated speculative patches and asks to compare actual Kabuto-era source. No runtime changes in this audit. Production remains untouched.

## Historical evidence
- 6C.3 original Kabuto: 85fdc2b017dafb1d5a48620f8bb5c2482e45e959.
- 7A.7 approved palace and performance by player: c1dd64bfcba45ccf3c1b9d94e285a41787497b90.
- 8B.1 approved tactical Kabuto 9/9 (including HUD/transitions/performance): 1577a8375387bc7eab725037eb50bcc18c69f126.
- 8B.2 pre-HD main: 48dd393d2bf846f769f740a7eb89dcd861f5b67d.
- Rejected HD snapshot: 162d739b1faf4d626c02561381903572779e22b9, backup/naruto-hd-rejected-9a6c.
- Rollback 8cea868d4a46ba2d6e1ed18c534d9bd213ce6f7d has only five markdown differences versus main. QA profile 0d99dcc0dd62633abb81ff57822933997bd1f8ea changes only field diagnostics, not art.
- 8B.1 to main: 25 commits, 12 changed files, no Konoha engine, rendering, CSS or binary image changes. Arena changes: Kabuto damage/cooldowns; optional reference loadout; sandbox label/navigation. Cannot attribute a 3x sustained FPS drop in Konoha to these changes on source evidence alone.
- Recursive Git tree complete at all five inspected refs. Image counts/bytes (assets PNG/WebP/JPG/JPEG/SVG): 6C.3 100/8885459; 8B.1 112/9208857; 8B.2 112/9208857; 9A.6.C 113/9341204; QA 112/9208857. HD PNG 132347 bytes, removed from current runtime. Eleven duplicate image hash groups, 1335570 redundant bytes in baseline tree. Not evidence of double GPU loading.
- Prior QA explicitly did not measure FPS in browser; 90–100 FPS is player-reported, not independently measured.

## Static audit candidates
1. Field atmosphere: CSS filter on stage, separate Canvas2D at up to 1.5 DPR, 60 Hz weather cadence, full viewport clear/composite, up to 560 storm strokes and nighttime gradients. Dynamic WebGL scale does not control this canvas. Preexisting code; high-priority isolation test, not proven root cause.
2. All three regions built eagerly, inactive objects kept in scene and memory; original ground meshes retained with merged batches. Lazy construction and controlled resource lifecycle may reduce startup/memory; hidden objects are not necessarily rendered.
3. Field tick loops billboards twice, sorts visible list every frame and sets renderOrder, plus gear JSON stringify, chest checks and snapshots. Cache stable ordering and dirty-state updates where correct. Preexisting, not identified as sudden regression.
4. Konoha 7A.x art changes introduced new fences, gardens, fixtures, bridge meshes and materials; source shows individual transparent billboard/shadow geometry, terrain batching excludes transparent objects. Compare 6C.3 vs 7A.7 by measuring actual draw calls. Do not remove approved art blindly.
5. HD field canvas 24x32 to 72x96 (9x pixels per update); transient possible cost, reverted. No proof it explained original decline. HD arena switched texture and shader material flag when alternating sheets; backed up only.
6. Production and preview have separate persisted preferences and browser/device state; deployment cache/live commit identity, viewport, refresh rate, weather, backend (WebGL versus Canvas fallback), GPU and browser profiling not yet verified. Avoid equating disk size with FPS.
7. Parent arena loop exits early when campaign iframe is active; no source proof of two simultaneous game render loops in that route.

## Mandatory workflow lesson / durable project rule
Before any performance or visual repair: identify last player-approved exact commit, compare source and asset hashes, isolate one variable, measure same scene/device/viewport/weather/graphics/refresh and actual deployed revision, profile CPU/GPU/draw calls/frame time/1% lows, verify browser visuals, then propose a narrow change. Never claim performance recovered from syntax/unit checks, or confuse a backup/rollback with verified visual repair. Do not request repeated broad playtests without new diagnostic evidence. No further Naruto redesign until exact first model is recovered and baseline is measured. Performance target is relative to approved measured baseline (proposed maximum 5% regression), not merely 60 FPS. Preserve approved visuals/gameplay and production.

## Next controlled experiment
Independent historical reference 8B.1 against current 8B.2/QA, same Konoha conditions, then individually isolate atmosphere/compositing, geometry/batching, backend and preferences. A 90 FPS baseline is 11.1 ms/frame, 30 FPS 33.3 ms/frame: identify approximately 22.2 ms of extra work rather than guessing from image bytes. No code changes authorized by this audit. No new FPS claim.
