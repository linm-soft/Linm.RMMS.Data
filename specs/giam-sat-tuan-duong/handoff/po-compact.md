# Handoff compact — po

schemaVersion: 1
feature: giam-sat-tuan-duong
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:20:00.000Z
taskId: task_aa2ac322

## Decisions
- changeScope: new_page (native · web SuperviseRoadPage SSOT · BY-URL `/giam-sat/tuan-duong`)
- formPattern: N/A (list · RO · no submit)
- DoD: Live GET check-ins + patrolType=Tuần đường · filter supervise-road · summary · rich cards · segMap/detail nav · dual chrome · cấm fake/POST/export/omit type
- open questions: none (autoApprove · hash skip · GAP-MOB-GSTD-* closed)

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · DES-MOB-SUP-FILTER · patrolType lock
- reviewUrl= (Design next · ui/prototype/ios|android)
- peerStdUrl= — (cấm mfeStdUrl)

## Action tree (ids only)
- this: giam-sat-tuan-duong (list owner)
- cite: giam-sat-ban-do · giam-sat · giam-sat-tuan-kiem · giam-sat-tk-gs-td
- pending_confirm: giam-sat-detail
- chrome same-slug: no enqueue

## Device AC (ids)
- AC-AUTH · AC-LOAD · AC-TYPE · AC-SEED · AC-FILTER · AC-SUM · AC-CARD · AC-MORE
- AC-NAV-MAP · AC-NAV-DTL · AC-EMPTY · AC-ERR · AC-OFFLINE · AC-DUAL · AC-PEER · AC-LEAVE

## API / bind (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · search/route/from/to/group/page)
- real-data §A/B PASS · filterScope supervise-road · export none · map none · progress none
- prefix mobile-bff/api/v1 · cấm ERP.* · cấm invent · cấm attendance-logs

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | sheet SUP-02 |
| segList/segMap | Danh sách/Bản đồ | Segment | map → ban-do |
| filter* | Lọc | Sheet | supervise-road |
| summary* | Tổng | SummaryCell | + group |
| card* | Điểm tuần | RichCard | §B road |
| loadMore | Tải thêm | Button | HasMore |
| empty/error/retry | — | Empty/Error | live |
| export | — | — | none |
| patrolType | Tuần đường | Hidden lock | required |

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/STATUS.md
