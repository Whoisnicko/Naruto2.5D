# VR12.1.2 — Enhanced ninja wind

VR12.1.1 playtest 9/10: increase wind and protect visible Naruto when sprinting downward. Existing atlas 9996d21b40d0aca7f4478c7a62dc140786a173d7 unchanged. Front sprint cells 8–14 have binary alpha and visible bounds inside 128px cell. Possible cause of apparent fading: field wind and dust canvas overlays. Fix: exclude projected union of normal actor opaque bounds (36,51)-(91,127) plus padding from both overlays. Boss wind mesh renders before actors; depth writes remain disabled. Increase from 10 to 24 streaks, longer, brighter and spread wider. No sprite, scale, movement or combat modifications. 14422 numerical geometry/mask assertions and four syntax checks passed. Actual visual clipping diagnosis and performance require browser playtest. Main untouched.

Kabuto: https://vr120-master-preview.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1212
Konoha: https://vr120-master-preview.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1212
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr120-master-preview
Rollback: 6e5d619a1543eea274f0c934e72bd49695f4531f
