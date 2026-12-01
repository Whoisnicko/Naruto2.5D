# VR12.1.3 — Front sprint repair

Playtest VR12.1.2: 9/10; wind quantity and intensity approved, frontal running remains defective. Inspection of original candidate versus production atlas revealed missing shoulder/arm pixels caused by compositing the master head. Frame 6 contained a disconnected hand. Restored 727 original candidate pixels in seven frontal sprint cells only, outside the central face region, without overwriting any previously opaque pixel. All seven now have one 8-connected component; alpha binary; all original visible bounds unchanged; 53 cells unchanged. 24-streak effect, geometry, masks, world scale and timing unchanged. No new generated art or combat changes. Four JS syntax checks passed. Browser playtest still required; no claim that all runtime occlusion issues are solved. Main untouched.

Kabuto: https://vr120-master-preview.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1213
Konoha: https://vr120-master-preview.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1213
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr120-master-preview
Rollback: 3326a2480953f9641fe4bec7eb89afa908e0ab8d
