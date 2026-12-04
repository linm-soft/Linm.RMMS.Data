# Handoff compact — qa

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:20:00.000Z
taskId: task_56ce0c54
priorTaskId: task_6bf3a0e6
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
formPattern: N/A (hub · FormMode View only)

## Decisions
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · cases A11,A10,A9,A3,P6,P6-2 · `--skip-start` · store bundle `com.drvn.rmms.store`
- A10-BFF: PASS · A11/A9/A3/P6/P6-2: FAIL early-stop
- error: `Không có emulator adb · GAP-QA-E2E-MOB-02`
- PNG: none · visual align: SKIP (no CORE) · **cấm** PASS static
- store: incomplete · capture=skip · worker skip → Pending capture
- Docker :5101/:5202 healthy trước CLI · iPhone 17 Pro Max Booted · Pixel_2 OOM/die
- mfeStdUrl: — (**cấm**)
- open questions: none
- DoR: **không PASS** · **cấm** queue completed → queue **failed** · qa_fail_rollback
- next: Pending capture re-QA khi adb ổn · review code (chain) · **cấm** re-run CLI trong task này

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | NavTitle | not captured |
| navBack | BackButton | not captured |
| guest*/Login | Empty+CTA | not captured |
| segList/Map | Segment | not captured |
| totalLabel/Count | Text | not captured |
| typeRow* | ListRow/RichCard | not captured |
| empty*/err*/Retry | Empty/Error | not captured |

## Screens / zones (ids only)
- DES-MOB-GSTS `#sc-supervise-asset-dash` · GSTS-00…07 · guestGate
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html#sc-supervise-asset-dash`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html#sc-supervise-asset-dash`
- PNG paths: — (missing)
- peerStdUrl= — · demo=N/A

## API / tasks (ids only)
- GET gis/summary-by-type · BFF mobile-bff/api/v1 · BE Gis
- T-QA-GIAM-SAT-TAI-SAN **FAIL**
- T-IOS/AND prior confirmed · runtime adb fail

## UNCLEAR
- none

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/qa/store/giam-sat-tai-san/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/qa/store/giam-sat-tai-san/manifest.json
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| review | after queue · or qa_fail_rollback → Pending capture |
| Dev | **cấm** start từ task QA · fix env adb ngoài task |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · rerun e2e trong task · start:std · mfeStdUrl · start role khác · queue completed khi DoR FAIL

<!-- compact schemaVersion=1 role=qa feature=giam-sat-tai-san taskId=task_56ce0c54 -->
