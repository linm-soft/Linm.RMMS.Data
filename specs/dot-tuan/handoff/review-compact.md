# Handoff compact — review

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:23:00.000Z
taskId: task_b77ed998
priorTaskId: task_a9956f8f
analyHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
designHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
bffHash: sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74
hashSkip: yes
autoApprove: ON
e2eQa: ON
review_confirm: approve
route_confirm: route_a
changeScope: new_page

## Decisions
- changeScope: new_page · hub WaveDHubPage · **cấm** typed CRUD / FilterBar/export / ERP.* / mfeStdUrl
- review_confirm: **approve** (autoApprove=ON) · code dual DoR PASS · path=review-code · QA A11 FAIL cited (harness)
- formPattern: N/A hub RO · GET×1 · card RO · empty/error live · CTA sibling toast / inspect→tuan-kiem
- mfe / be: native_dual · Step 4b SKIP · T-BE n/a · App→Bff only · **cấm** invent DotTuanController
- peer: cite tuan-duong / NhatKy · **≠** Activity
- Must: GAP-QA-E2E-MOB-02 (e2e appId→`com.drvn.rmms.store` · attach emulator)
- Should: GAP-MOB-E2E-VIS-01 (no CORE PNG) · Nice: DEBT-DT-SIBLING-01 toast stub
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết ca | NavTitle | PASS code |
| loading/error/empty | boot states | Status/Banner/Empty | PASS live |
| card.* | code · status · route · chainage | Text/Chip RO | PASS |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | toast sibling |
| btnPetitions | Sổ kiến nghị | SecondaryButton | toast sibling |
| btnInspect | Tuần kiểm… | SecondaryButton | → tuan-kiem |
| toast.loadFail | Không tải ca | Toast | PASS · cấm alert |

## Screens / zones (ids only)
- DES-MOB-DT-HUB `#sc-dot-tuan` · session-card · btn-close/petitions/inspect
- reviewUrlIos=`…/prototype/ios/index.html#sc-dot-tuan`
- reviewUrlAndroid=`…/prototype/android/index.html#sc-dot-tuan`
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1 (static PASS · visual BLOCKED)

## API / tasks (ids only)
- API-01 GET patrol/sessions · T-DT-IOS/AND-01..03 done · T-DT-QA-01 fail · T-BE n/a
- A10 PASS · A11 FAIL · A9/A3/P6 SKIP · visual SKIP
- Gaps closed Dev: GAP-MOB-DT-HUB-01..05 · open Must/Should above

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/review/findings.md
- qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Capture | Fix e2e launch id=`com.drvn.rmms.store` · attach emulator · re-capture CORE · Align UX |
| Sibling | tuan-duong-ket-ca · kien-nghi · kien-nghi-moi · kien-nghi-detail · tuan-kiem (pending_confirm · cấm start đây) |

## Cấm
- ERP.* · mfeStdUrl · start:std · re-e2e trong review · GAP-PKT-ROLE-01

<!-- compact schemaVersion=1 role=review feature=dot-tuan taskId=task_b77ed998 -->
