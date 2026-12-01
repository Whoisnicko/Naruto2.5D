# VR12.1 — Locomotion pilot

Model master VR12.0.3 accepted at 8/10; no further anatomy changes intended. New 1920×512 PNG with 60 actual cells, 128×128. Four idle cells byte-identical, 56 new generated-body motion frames, master head composited and side-run head inclined via nearest-neighbor. All feet bottom at row 126, transparent row 127; no cell edge clipping. Shared selector used in both original renderers; 9 fps walk and 14 fps sprint. Seven frames per direction and cycle, not eight. All 500 selector checks and 4 module syntax checks passed. Visual art quality and front/back sprint arm alignment remain pending. Other animation states remain static, as in the previous master branch. No production change.

Preview alias: https://vr120-master-preview.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr121
Konoha: https://vr120-master-preview.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr121
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr120-master-preview
Rollback: 2e28d5b18a4fcc3a0116a011b29a747554a47acc
