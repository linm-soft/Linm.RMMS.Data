# Handoff compact — po

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:43:17.000Z
taskId: task_c032ebd8

## Decisions
- changeScope: new_page (native · web SuperviseRoadJournalPage SSOT · BY-URL `/giam-sat/tk-gs-td`)
- formPattern: list + receiver-sign sheet (RO bulk · **không** POST check-in mới)
- DoD: Live multi-page GET check-ins + patrolType=Tuần đường · pageSize 500 · filter supervise-road · chat/card · group person · summary · sign sheet · dual chrome · cấm fake/map/export/omit type
- open questions: GAP-MOB-GSTJ-SIGN-01 → SA verify/add BE receiver-sign (không block PO list DoR)

## Screens / zones (ids only)
- SUP-JRN-01…09 · patrolType lock · pageSize 500
- reviewUrl= (Design next · ui/prototype/ios|android)
- peerStdUrl= — (cấm mfeStdUrl)

## Action tree (ids only)
- this: giam-sat-tk-gs-td (journal list owner)
- pending_confirm: giam-sat-tk-gs-td-detail
- cite: giam-sat-tuan-duong · giam-sat · giam-sat-tuan-kiem · nhat-ky
- cấm enqueue: giam-sat-ban-do · giam-sat-detail · map seg
- chrome same-slug: no enqueue

## Device AC (ids)
- AC-AUTH · AC-LOAD · AC-TYPE · AC-BULK · AC-SEED · AC-FILTER · AC-VIEW · AC-GROUP
- AC-SUM · AC-ROW · AC-CAP · AC-SIGN · AC-SIGN-CLR · AC-NAV-DTL
- AC-EMPTY · AC-ERR · AC-OFFLINE · AC-DUAL · AC-PEER · AC-LEAVE

## API / bind (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · from/to/group/page/pageSize=500/sort=asc)
- POST patrol/check-ins/receiver-sign · POST …/clear (SA GAP)
- real-data §A/B PASS · filterScope supervise-road · export none · map none · progress none
- prefix mobile-bff/api/v1 · cấm ERP.* · cấm invent · cấm journal-lines primary

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | sheet SUP-JRN-02 |
| viewChat / viewCard | Dòng thời gian / Danh sách | Segment | ≠ list↔map |
| groupPerson | Group theo nhân sự | Checkbox | client sort |
| summary* | Tổng | SummaryCell | + group |
| rowChat / rowCard | Điểm tuần | Thread/Card | §B road bulk |
| reviewBtn / signSheet | Nhận xét / ký | Button+Sheet | POST receiver-sign |
| empty/error/retry/cap | — | Empty/Error/Text | live |
| export / map | — | — | none |
| patrolType | Tuần đường | Hidden lock | pageSize 500 |

## UNCLEAR
- GAP-MOB-GSTJ-SIGN-01: BE GET-only vs web POST — handoff SA (PO DoR list PASS)

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/STATUS.md
