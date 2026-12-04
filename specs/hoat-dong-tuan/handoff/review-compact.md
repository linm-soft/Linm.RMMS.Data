# Handoff compact — review

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T17:35:00.000Z
taskId: task_fa6236d0
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
analyHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
priorQaHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile
review_confirm: fix_gaps

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/hoat-dong/tuan` · api —)
- formPattern: N/A · BFF none · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- Spec/Dev hash chain: **aligned** (cb1dd7e0…) · versionGate OK
- QA prior: **fail** · login→`sc-home` · GAP-QA-STORE-01/03 · GAP-MOB-E2E-VIS-01 · store_capture=skip
- review_confirm: **fix_gaps** (autoApprove closes gate · **không** ship approve)
- F-HDTU-01 P0 e2e · F-HDTU-02 P0 no CORE PNG · F-HDTU-03 scope · F-HDTU-04 inventory OK
- next: `/agent-qa-mobile` re-run (fix login→home) · **cấm** re-Dev trừ code gap mới
- twin: cuc-tuan share PatrolActivityPage · sibling tuan-duong/tuan-kiem pending_confirm
- open questions: none
- DoR: **PASS** (findings+compact) · verdict fix_gaps · queue **completed**

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP · live unproven |
| navBack | Quay lại | BackButton | → hoat-dong |
| tileRoad | Tuần đường | HubTile | → twin tuan-duong |
| tileRoadSub | Ghi nhận… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile | → twin tuan-kiem |
| tileInspectSub | Kiểm tra… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-HDTU `#sc-hoat-dong-tuan` · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT
- PNG: A11/A9 only · **missing** A3/P6 · visual blocked
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · T-BE n/a
- T-IOS/T-AND-HDTUHUB: Dev PASS
- T-QA-HDTUHUB: **fail** → re-QA
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/review/findings.md

## VERIFY
- Spec/SA/TL/Dev consistency: PASS
- QA e2e + visual: **FAIL** → fix_gaps
- **cấm** e2e/build/start:std ở Review · crawl 5d skip

## Findings counts
- P0: 2 (F-HDTU-01/02) · info: 2 · review_confirm: fix_gaps · post_review: skip

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/qa/store/hoat-dong-tuan/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | Re-run e2e-qa-mobile · fix login→`sc-home` · capture A3/P6 · clear F-HDTU-01/02 |
| Dev | Only if new code gap after re-QA |

<!-- compact schemaVersion=1 role=review feature=hoat-dong-tuan taskId=task_fa6236d0 -->
