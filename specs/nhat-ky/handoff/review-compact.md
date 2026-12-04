# Handoff compact — review

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:20:00.000Z
taskId: task_ffec8d24
priorTaskId: task_50b24ee4
contentHash: sha256:nhat-ky-control-hint-20261120
bffContentHash: sha256:nhat-ky-bff-20261120
analyHash: sha256:nhat-ky-control-hint-20261120
autoApprove: ON
e2eQa: ON
review_confirm: approve
route_confirm: route_a
changeScope: new_page

## Decisions
- changeScope: new_page · hub JournalEntryPage · **cấm** typed CRUD / FilterBar/export / ERP.* / mfeStdUrl
- review_confirm: **approve** (autoApprove=ON) · code dual DoR PASS · QA A11 FAIL cited (harness)
- formPattern: N/A hub · GET×1 resolve · hit toast+replace · miss empty+CTA · error no fake
- mfe / be: native_dual · Step 4b SKIP · T-BE n/a · App→Bff only
- peer: cite web-rmms-cam-journal · **≠** cong-viec-nhat-ky
- Must: GAP-QA-E2E-LAUNCH-01 (e2e appId→`com.drvn.rmms.store`) · **cấm** đổi PRODUCT_BUNDLE_IDENTIFIER product
- Should: GAP-MOB-E2E-VIS-01 (no CORE PNG) · Nice: DEBT-NK-SESSION-01 toast stub
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | PASS code |
| loading | Đang tải… | Loading | PASS |
| emptyTitle/Body | Chưa có ca… | Empty | PASS |
| btnBackPatrol | Về tuần đường | PrimaryButton | PASS |
| loadError | Không tải được ca | Error | PASS |
| list/form/export | — | OUT | locked |

## Screens / zones (ids only)
- DES-MOB-NK-HUB `#sc-nhat-ky` · TD-04 · loading/empty/error/hit-redirect
- reviewUrlIos=`…/prototype/ios/index.html#sc-nhat-ky`
- reviewUrlAndroid=`…/prototype/android/index.html#sc-nhat-ky`
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1 (static PASS · visual BLOCKED)

## API / tasks (ids only)
- API-01 GET patrol/sessions · T-NK-IOS/AND-01..03 done · T-NK-QA-01 failed · T-BE n/a
- A10 PASS · A11 FAIL · A9/A3/P6 SKIP
- Gaps closed Dev: GAP-MOB-NK-HUB-01..06 · open Must/Should above

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/review/findings.md
- qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Capture | Fix e2e launch id=`com.drvn.rmms.store` · re-capture CORE · Align UX |
| Sibling | nhat-ky-session/moi/line · tuan-duong (pending_confirm · cấm start đây) |

## Cấm
- ERP.* · mfeStdUrl · start:std · re-e2e trong review · GAP-PKT-ROLE-01

<!-- compact schemaVersion=1 role=review feature=nhat-ky taskId=task_ffec8d24 -->
