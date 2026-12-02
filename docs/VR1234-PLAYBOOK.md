# VR12.3.4 — Ninja weapon throwing

Base VR12.3.3 playtest approved 10/10. Existing 128-frame atlas untouched. Add 16 throw cells (four directions, kunai/fuma preparation and release) as a separate 512×512 texture, derived from approved melee windup and jutsu thrust without redrawing opaque body pixels; weapons composed behind body only on preparation. New 144×48 projectile atlas: kunai, conventional shuriken (reserve, no new binding), Fuma. K and F keep their original combat simulation, windup, speed, cooldown, damage, range, piercing and projectile kinds; add visual-only weaponArt metadata for normal Naruto. Fuma rotates in flight; kunai aligns to flight direction. Shared frame selector, scale .95, distinct atlas, fallback to approved body poses and existing projectile effects. No other characters or Kyubi art changed. 7738 selector/direction/scale assertions and five module syntax checks passed. No browser visual test yet. Main remains unchanged. Hand-grip alignment, timing perception, and appearance in motion need playtest.

Kabuto: https://vr123-jutsu-art-review.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1234
Konoha: https://vr123-jutsu-art-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1234
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr123-jutsu-art-review
Rollback: 1c100be48a9ba08173e87c3b57651cd48f123b5c
