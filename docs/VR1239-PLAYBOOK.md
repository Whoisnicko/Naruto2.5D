# VR12.3.9 — Lateral head alignment

VR12.3.8 playtest 8/10: neck and face still defective in both lateral directions; other checks OK. Replaced the prior five-row neck fill with a rigid translation of the existing head artwork: 5 native pixels rearward, 3 downward, with no resizing, rotation, or recoloring. Compared actual decoded sprite crops at offsets (0,0), (3,2), (5,3), and (7,4); selected (5,3) as a visual compromise. Actual decoded PNG QA on initial candidate: 7758 selected RGBA pixels copied exactly, all 14 lateral sprint cells changed, all other 46 cells unchanged, no changes below the neck region (local head top +29). Follow-up mask includes one extra trailing headband pixel in each right-facing frame; original body pixels outside head mask above jaw preserved (observed shoulder/arm pixels). Shared loader for both renderers. No changes to animation timing, movement, combat, weapons or PNG source. Approved Fuma/kunai file basenames remain VR12.3.5. Lab compares original and new composition; browser visual approval pending. Production stays at 763296f (VR12.3.5). Cloudflare exact preview URL must be confirmed by PR #39 bot or Dashboard, not inferred. Previous VR12.3.8 URL is immutable and not the new build.

Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr1237-sprint-occlusion-review
PR: https://github.com/Whoisnicko/Naruto2.5D/pull/39
Paths: /sprint-neck-lab.html?v=vr1239 ; /konoha-three-lab.html?sandbox=1&v=vr1239 ; /?arenaPractice=1&boss=kabuto&phase=1&v=vr1239
Rollback: ad31bdf9406b1f1db501900a0caec7b8c082cff1
