# VR12.1.1 — Directional sprint wind

VR12.1 locomotion approved at 10/10. Preserve atlas and approved actor selector byte-for-byte. Replace normal Naruto's generic running overlay with 10 bounded, tapered world-space wind streaks, with smooth onset and immediate reset at stop. Both original renderers share deterministic wind geometry. Konoha retains dust, removes redundant unrelated screen-space streaks; sprint intensity strengthens wind. Boss engine preserves legacy dash FX for other characters and Kyubi. No new character art, gameplay speed or camera changes. 6006 geometry/reset assertions and 3 module syntax checks passed. Browser visual/performance validation pending. Main unchanged. Combat/jutsu art remains static in this pilot as in VR12.1.

Kabuto: https://vr120-master-preview.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1211
Konoha: https://vr120-master-preview.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1211
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr120-master-preview
Rollback: 92a599c4a8cc05ecdf319746740d3d0dd9fdcd38
