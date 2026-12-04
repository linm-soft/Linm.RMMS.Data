# Handoff compact — po

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:45:30.000Z
taskId: task_1de4bf04
contentHash: sha256:cttkd-detail-po-requirement-20261119
priorHash: sha256:cttkd-detail-analy-20261119-024147

## Decisions
- changeScope: new_page (sheet RO · hide-null · no submit)
- formPattern: N/A · write=none · toolbar/export=none
- route: `/cuc/tuan/tuan-kiem/:id` · PatrolInspectDetailPage · PH-10 · native · cấm mfeStdUrl
- API: GET `patrol/findings/{id}` only · cấm invent / ERP.* / CRUD / recheck
- twin: hoat-dong-tuan-tuan-kiem-detail = share page · pending_confirm · cấm auto-start
- parent: cuc-tuan-tuan-kiem list row → detail · back pop list
- open→closed: twin share · write OUT · hash skip analy (cấm re-scan)

## Screens / zones (ids only)
- PH-10 sheet · `#sc-cuc-tuan-tuan-kiem-detail` · data-testid=cuc-tuan-tuan-kiem-detail
- fields: code · findingKind · status · hangMuc · km · side · scope · source · sessionRoute · dueAt · description
- chrome: TopBar · Back · loading · emptyMiss · btnRetry · errorToast
- tabs: none · dual chrome iOS=Android
- reviewUrl= (Design next) · peerStdUrl= — · demo=N/A

## Action tree (slim)
- this: cuc-tuan-tuan-kiem-detail (sheet)
- chrome/GET/retry/hide-null/back: cấm enqueue
- back: cuc-tuan-tuan-kiem reuse
- twin: hoat-dong-tuan-tuan-kiem-detail pending_confirm
- auth: dang-nhap reuse · không enqueue
- OUT enqueue: Edit/Save/Recheck/export/filter

## Device AC (ids)
- AC-CTTKD-01..10 · dual · auth · miss/empty/error+retry · hide-null · km/dueAt · twin reuse · no write/export

## API / bind (ids only)
- GET patrol/findings/{id} · BFF → PatrolFindingsController
- PathParam findingId · hide-null 11 fields · §D map none · §E display-only
- OUT: invent path · POST/PUT/DELETE · ERP · mock detail

## real-data
- §A/B cited · priorHash analy-20261119-024147 · hash skip · cấm re-scan

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md
