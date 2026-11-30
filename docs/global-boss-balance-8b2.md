# 8B.2 — Global Boss Balance I: calibration and Kabuto
8B.1 user approval 9/9, entertainment 5/10, very easy, production authorized. Main fast-forward verified identical to approved candidate; see docs/kabuto-release-8b1.md. Main documentation head 98868ed69c26ac37b325dd9596db20318a1c9da4 remains unchanged for 8B.2 review. Rollback backup/production-before-8b1.

## Findings
Practice uses the saved build if present, so prior boss reviews are not controlled difficulty tests. statsFor sums gear and learned skills. playerHurt uses max(1,raw damage - equipment/skill defense - character defense - active guard buff); Kyubi then multiplies by .65 and rounds, floor 1. Defense can largely neutralize weaker multihits, but global damage formula is unchanged pending evidence; do not equate raw HP/damage with difficulty. Current base HP: Zabuza 1440, Haku 1200, Kabuto 1500, Gaara 1900, Orochimaru 2400, Kimimaro 2800, Sasuke 2600, Jiraiya 3000. Scripted Mist stages, shields, phases, healing and narrative floors affect effective HP; no global HP ranking inferred.

## Reference practice
Optional ?arenaPractice=1&balanceKit=1 in isolated sandbox only, never campaign. Fresh newRPG kit, 600 XP (LVL 7), headband, vest, pants, sandals, kunai, bracer, charm, skills fists/reflex/focus/giant/guardMaster/chakraMaster. Actual stats from source: +7 attack, +12 defense, +20% speed, +8 percentage points crit, +5 chakra regen, +10% ninjutsu. Standard starter consumables. God Mode starts OFF in reference practice without changing persisted setting; C tools display actual live stats and preserve optional reference query on phase switches. Reference is starting kit, not a locked build; do not use boosts or change equipment for comparative tests. Existing sandbox isolation and save guards retained. Normal practice without query retains existing behavior. No dynamic level scaling.

## Kabuto tuning proposal implemented in isolated branch
Only damage and selected cooldowns changed; HP, seven original plus three new attack mechanics, telegraphs, recovery, arena, reward, progression and heal cap unchanged. Changes raw damage / cooldown seconds:
scalpel 24 -> 30 / 3 unchanged
disrupt 16 -> 22 / 12 -> 10
extract 15 -> 21 / 14 -> 12
incisionDash 23 -> 30 / 8 -> 6.5
medicalPulse 18 -> 24 / 8 -> 7
sterileField 22 -> 29 / 13 -> 11
cross 27 -> 34 / 9 unchanged
autopsy 14 -> 18 per pulse / 15 unchanged
Other boss data exactly unchanged. No player-wide nerf or global formula change. Numerical choices provisional, awaiting playtest. Other bosses to be calibrated after feedback rather than blindly changing all.

## QA
27/27 existing Kabuto focused regressions on final revised source (including 120s phase simulations), plus 15/15 reference-kit/source checks: schema validity, Giant unlock, LVL 7, fresh arrays/objects, 5 query guards (simple URLSearchParams adapter in JS isolate), other boss data equality, non-damage/cooldown properties preserved, God OFF, phase switch query, live build display, sandbox save guard, tools syntax. Initial test harness lacked URLSearchParams; reran with adapter. No real browser, FPS, full smoke suite or Cloudflare preview verified. Playtest with God Mode OFF; use identical reference kit, compare Kabuto and other bosses in complete phase-1 fights, report relative difficulty and enjoyment; do not claim all bosses balanced. Test C tools and isolation. No promotion before user approval.
Preview expected https://balance-global-8b2.naruto2-5d.pages.dev/?arenaPractice=1&boss=kabuto&phase=1&balanceKit=1&v=8b2
Production https://naruto2-5d.pages.dev/?v=8b1
Repo https://github.com/Whoisnicko/Naruto2.5D/tree/balance/global-8b2
Preserve historical 17 exact criteria untraceable, Kimimaro polish, enemy redesign, HD facades, optional X/Y, mandatory final-beta Character Design Overhaul.
