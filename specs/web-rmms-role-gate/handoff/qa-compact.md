# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-role-gate
packKind: shell
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T13:52:44.000Z
contentHash: sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798
taskId: task_a2d342bb
changeScope: edit_page
route_confirm: keep
autoApprove: ON
e2eQa: ON
verdict: FAIL

## Decisions
- changeScope: edit_page · packKind shell · dual native
- e2eQa: ON · yarn e2e-qa-mobile · **FAIL** (A10 PASS · A11/A9/A3/P6/P6-2 FAIL)
- iosPhase: phase1_iphone · A4-IPAD DEFER
- stack: API:5101 · BFF:5202 host dotnet · PG/Redis docker (compose NuGet 401 → --skip-start)
- bundle/package: com.drvn.rmms.store (override CLI default org.linmsoft.rmms)
- VERIFY GATE: iOS xcodegen+build · Android assembleDebug · BFF dotnet **PASS**
- root: **GAP-DEV-MOB-CRASH-01** LinmCopy 6 duplicate keys → iOS cold-start crash
- Android: auto-gen flow miss guest→login order · yaml rewritten guest→Tôi
- visual align: **BLOCKED** thiếu A3/P6 CORE PNG · cấm PASS visual
- next: qa_fail_rollback → Dev remove LinmCopy dups · re-QA · **cấm** start review
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| profile.jobTitle*/package* | Chip RO | blocked e2e |
| roleCaps.* | Flag RO | blocked e2e |
| incident.btnAssign | gated | blocked e2e |
| home/hub tiles | gated | crash before staff home |

## Screens / zones (ids only)
- RG-00 · RG-01 · RG-03a..d · FAIL harvest CORE
- PNG: qa/screens/A11-LAUNCH.png · A9-LOGIN.png · A11-LAUNCH-ios-crash-springboard.png · P6-CORE-fail-login.png
- store: qa/store/web-rmms-role-gate/
- e2e: qa/e2e/ios.yaml · android.yaml (guest→login→Tôi)

## API / tasks (ids only)
- T-QA-RG-01: **FAIL**
- FormMode↔API: A10 BFF PASS · profile enrich not exercised live
- debt: Dev fix LinmCopy dups · re-run e2e-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/qa/store/web-rmms-role-gate/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/qa/store/web-rmms-role-gate/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/STATUS.md
- LinmCopy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS/Presentation/Shared/LinmCopy.swift
