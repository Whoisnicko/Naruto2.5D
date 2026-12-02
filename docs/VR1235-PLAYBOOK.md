# VR12.3.5 — Fuma polish

VR12.3.4 playtest approved 10/10 except Fuma appearance/rotation. Replace only Fuma visual art. 16 rasterized angular phases (one quarter-turn, repeating with fourfold blade symmetry) in new 864×48 weapon atlas; first two cells unchanged byte-for-byte. New Fuma curved blade shape, metallic shading, central transparent hole, at least 3px margin in every frame. Both renderers use same frame selector, 5.8 rad/s instead of 20; display size 2.0 instead of 1.8 to compensate for transparent margin, visual only. Held Fuma art replaced in four preparation cells; all previously opaque body pixels preserved relative to approved combat windup, other 12 throw cells byte-identical. 128 main actor frames, attack timing, projectile speed, collision, damage, K kunai, regular shuriken reserve, Kyubi and other characters unchanged. 9097 numerical assertions and four module syntax checks passed. Actual browser animation/quality pending. Main unchanged.

Kabuto: https://vr123-jutsu-art-review.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1235
Konoha: https://vr123-jutsu-art-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1235
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr123-jutsu-art-review
Rollback: a4fa8a38307aa1d139fb6a85214c6709531eaa81
