# VR12.2.1 — Physical combat pilot

VR12.2 poses approved 10/10. Preserve both PNGs byte-for-byte (locomotion: e31ea98559d1fc3b69b3ba574bf00ea96660a018; combat: d626b8632a9fdb5daae3330c9dae03a3db085edd). Assemble a shared 2688×512 canvas, 21 columns × four directional rows, 128×128 cells, identical world scale and pivot. Columns 0–14 locomotion, 15–20 guard/windup/punch/return/kick/recovery. Timed melee art uses actual attack windup, punch→kick→heavy punch (existing punch reused for third), dash strike punch, guard pose. No gameplay or FX changes. Missing combat PNG falls back to idle art, never legacy Naruto. Still no dedicated damage/finisher/fall or jutsu poses; do not claim finished combat art. Independent generated combat poses may differ slightly from locomotion despite same scale; visual consistency requires playtest. Syntax and 806 selector assertions passed. Main unchanged.

Kabuto: https://vr122-combat-art-review.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1221
Konoha: https://vr122-combat-art-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1221
Stable: https://f3298644.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1213
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr122-combat-art-review
