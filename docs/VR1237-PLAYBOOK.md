# VR12.3.7 — Lateral sprint occlusion review

VR12.3.6 playtest 8/10: lateral face/neck defect persists, head proportion, body join and all other checks OK. No production promotion. Existing front-only exclusion rectangle (36,51)-(91,127) is not reliable for lateral silhouettes. For side sprint columns 8–14, both dust and wind now exclude the entire projected actor plane using four world-space corners and padding. Original sprite and previous 52-pixel seam repair retained. Other animations, Fuma, movement and arena renderer mechanics unchanged. Sandbox query sprintArtOnly=1 hides wind and dust only, not combat effects. New sprint-neck-lab.html compares actual raw PNG and repaired atlas at pixel scale without 3D effects. This is a targeted hypothesis, not a confirmed visual fix. Browser playtest and Cloudflare deployment not independently verified.

Preview: https://vr1237-sprint-occlusion-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1237
A/B: https://vr1237-sprint-occlusion-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1237&sprintArtOnly=1
Sprite lab: https://vr1237-sprint-occlusion-review.naruto2-5d.pages.dev/sprint-neck-lab.html?v=vr1237
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr1237-sprint-occlusion-review
Production remains VR12.3.5.
