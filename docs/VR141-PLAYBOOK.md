# VR14.1 — Roster animation infrastructure

2026-12-02: Teuchi A approved 7/10. All seven masters consolidated to main efd0d28a8a844441578012b6c7cdd9cef869d895; backup/production-before-vr137. Production Cloudflare deployment not yet independently verified.

Audit: Konoha NPC paint uses generic 24×32 frames; playable hero and Naruto/Kabuto have separate paths. Do not modify existing approved combat, movement, jutsu, Fūma or pending lateral sprint artifact. New isolated data module maps per-ID source, 32×48 / 48×72 / 64×96 native cells, foot anchors, nominal world heights and clip definitions. Loader validates dimensions and supplies placeholders on failure. Atlas uses 13 columns: idle 0, six walk 1–6, six run 7–12; only actually supplied clips are accessible. Missing run falls back to walk or idle; Teuchi is civilian. No production gameplay edits.

Kakashi pilot: six slots per direction, procedural lower-leg pixel remapping below y35 (no arms, head or torso motion). 24 frames pass connected silhouette and foot y46 checks; upper body byte-identical, front/back each 5 distinct frames, sides 6 each. Not final artistic locomotion. All seven master idle cells (28 views) exactly match their sources; all declared anchors verified; seven missing-asset fallbacks tested. Tests executed on pixel-buffer canvas emulator, not browser. Frame selection bounds tested across 200 times × 4 directions × 3 states × 7 models. Lab provides direction, idle/walk/run selection (actual fallback indicated), pause, stepping, speed, lateral travel preview, frame strip, native roster preview and load progress. Run and the remaining six characters' animated clips are not implemented. Next VR14.2 author full-body walk/run cycles, beginning Kakashi, then NPC world integration in VR14.3; preserve legacy movement during review.

GitHub: https://github.com/Whoisnicko/Naruto2.5D/tree/vr141-roster-animation
Production: https://naruto2-5d.pages.dev/
Lab path: /roster-animation-lab.html
Code/lab commit: d253336e9ac805279576f46d101c8757e383f446
Preview URL: use confirmed Cloudflare PR report, not guessed.
