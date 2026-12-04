# Handoff compact — qa

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:38:00.000Z
taskId: task_6e01e822
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
analyHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461
bffContentHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461

## Decisions
- formPattern: N/A (list + chips + CTA/nav) · FEEDBACK-LIST · DES-MOB-FEEDBACK-LIST
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11+ blocked · visual **SKIP** (no CORE PNG)
- error: `Không có emulator adb · GAP-QA-E2E-MOB-02`
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Pixel_2 boot rồi adb mất
- bundle/package: `com.drvn.rmms.store`
- DoR: **không PASS** · **không** yarn queue completed → queue `failed` · qa_fail_rollback
- open questions: none (DEP-MOI / DEP-DETAIL · GAP-F-TGY-02 known debt)
- next: Pending capture re-run e2e · then `/agent-review-mobile` when capture PASS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Góp ý hệ thống | LargeTitle | not captured |
| btnNew | Gửi góp ý mới | Button primary | → toi-gop-y-moi |
| statusFilter | chips | Chip filter | ''·pending·…·rejected |
| listEmpty/listError | empty/error | EmptyChrome | dual |
| row.* | card meta | Text/Badge | DTO · ICT |
| search/export/body | — | OUT | cấm invent |

## Screens / zones (ids only)
- S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST · btnNew · statusFilter · listEmpty · listError · row.card
- PNG: none (GAP-QA-E2E-MOB-02) · store `qa/store/toi-gop-y/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET integration/feedbacks not exercised in UI
- **T-QA-TGY-01** FAIL (capture) · deps T-IOS-TGY,T-AND-TGY done

## Debt
- DEP-MOI / DEP-DETAIL · GAP-F-TGY-02
- GAP-QA-E2E-MOB-02 — Pending capture (không sửa trong QA ×1)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/qa/store/toi-gop-y/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/qa/store/toi-gop-y/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/STATUS.md
