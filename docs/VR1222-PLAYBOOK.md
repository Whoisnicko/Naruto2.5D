# VR12.2.2 — Combat scale matching

VR12.2.1 playtest 10/10; only combat model size needs adjustment. Measured original PNG alpha bounds: mean walk/combat heights by direction approximately 73/77, 69/73, 69/74, 73/73 px. Apply uniform 0.95 world scale to melee atlas columns 15–20 only; preserve original PNG bytes, nearest filtering, cell dimensions, foot pivot, locomotion, wind, damage, timing and selector. Both arena and Konoha (including clone renderer) use shared approvedDimensions(source,col). Pose width and naturally crouched sprint height still differ; visual approval pending. 722 assertions and four JS syntax checks passed. No production changes.

Kabuto: https://vr122-combat-art-review.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1222
Konoha: https://vr122-combat-art-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1222
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr122-combat-art-review
Rollback: 0c3d0af6024c7b976c3111698af08d268be78652
