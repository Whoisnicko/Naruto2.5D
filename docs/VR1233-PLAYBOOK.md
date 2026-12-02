# VR12.3.3 — Jutsu engine integration

Art VR12.3.2 approved 10/10. Shared runtime atlas 4096×512, 32 columns × four directions, 128px cells: original 104 frames unchanged plus 24 approved jutsu poses. Same .95 combat scale. Standard normal Rasengan (Space) uses seal, palm-up, assistant, thrust and recovery poses; Kage Bunshin (L) uses prepare/hold/recover. Charge visually faces the assistant in the selected horizontal direction without modifying aiming. Shared formation separation 1.42 and orb height 1.04 are provisional artistic calibration; orb uses existing separate VFX. Blocked assistant position cancels normal charge, refunds its base cost and resets cooldown; no unassisted normal Rasengan launched in those cases. Existing max 4s charge, steering, damage, and recovery preserved. Advanced G / Kyubi / scripted clash variants not redesigned. Normal smoke lifecycle remains existing. Existing effects still provisional; exact three-hand registration and visual impact need browser playtest. Six JS modules syntax validated; 1052 selector/scale/formation assertions passed; no actual browser playtest. Main unchanged.

Kabuto: https://vr123-jutsu-art-review.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&v=vr1233
Konoha: https://vr123-jutsu-art-review.naruto2-5d.pages.dev/konoha-three-lab.html?sandbox=1&v=vr1233
Repo: https://github.com/Whoisnicko/Naruto2.5D/tree/vr123-jutsu-art-review
Rollback: 1e7c0ab54fc21c4abca6aaa70462addf211cb05b
