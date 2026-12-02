# VR12.3.6 — Lateral sprint neck seam

User reports face/neck clipping when sprinting left/right. Inspected original 1920×512 RGBA atlas: head compositing leaves a transparent seam in 13 of 14 lateral sprint frames. Shared loader fills only confirmed transparent seam pixels using adjacent original opaque colors and a tapered collar edge; original PNG remains unchanged. The frame without the gap is untouched. Actual decoded PNG test executed the committed repair function: 52 added pixels, zero existing opaque pixels modified, zero changes outside the affected 13 lateral sprint cells, second pass 0 changes. All 47 other cells unchanged. No changes to size, head proportions, gameplay, sprint speed, timing, combat, Fūma or other character assets. Browser quality validation still pending. Cache keys updated in both renderer entry chains.

Production approved VR12.3.5 remains at 763296f3f71edd1dc6cf9b39497c24b40ed29fad. Preview alias expected (Cloudflare deployment not verified): https://vr1236-sprint-neck-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1236
Kabuto: https://vr1236-sprint-neck-review.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1236
GitHub: https://github.com/Whoisnicko/Naruto2.5D/tree/vr1236-sprint-neck-review
Rollback: 763296f3f71edd1dc6cf9b39497c24b40ed29fad
