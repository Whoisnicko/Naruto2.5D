# VR12.0.1 — Foot anchor fix

VR12.0 PNG contained both feet. Negative world-space offset incorrectly put the sprite partly below the arena floor. Corrected all four cells by moving their unchanged body pixels down 15 px, leaving one pixel transparent beneath the feet. Zero negative offset shared in both engines. Nominal visible height 2.2 instead of 2.4 world units (uniform 8.3% decrease, artistic calibration pending). Still static master preview, not completed animation replacement. Production remains unchanged. Syntax and four pixel-equivalence checks passed; browser visual validation pending.

Kabuto: https://vr120-master-preview.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1201
Konoha: https://vr120-master-preview.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1201
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr120-master-preview
