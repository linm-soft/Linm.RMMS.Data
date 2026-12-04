# Handoff compact — po

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach-detail
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:35:00.000Z
taskId: task_aaf283e4
contentHash: sha256:cntdd-detail-po-requirement-20261119
priorHash: sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea

## Decisions
- changeScope: new_page (sheet RO · hide-null · no submit)
- formPattern: N/A · write=none · toolbar/export=none
- route: `/cuc/nghiem-thu/danh-sach/:id` · AcceptDetailPage · PH-10 · native · cấm mfeStdUrl
- API: GET `patrol/nghiem-thu/{id}` only · cấm invent / ERP.* / CRUD / scores/media UI
- twin: hoat-dong-nghiem-thu-danh-sach-detail = share page · pending_confirm · cấm auto-start
- parent: cuc-nghiem-thu-danh-sach list row → detail · back pop list
- open→closed: twin share · write OUT · hash skip analy (cấm re-scan)

## Screens / zones (ids only)
- PH-10 sheet · `#sc-cuc-nghiem-thu-danh-sach-detail` · data-testid=cuc-nghiem-thu-danh-sach-detail
- fields: code · template · route · km · status · result · resultNote · inspectedAt · workStarted · workEnded · assignee · zone · fieldInfo · note
- chrome: TopBar · Back · loading · emptyMiss · btnRetry · errorToast
- tabs: none · dual chrome iOS=Android
- reviewUrl= (Design next) · peerStdUrl= — · demo=N/A

## Action tree (slim)
- this: cuc-nghiem-thu-danh-sach-detail (sheet)
- chrome/GET/retry/hide-null/back: cấm enqueue
- back: cuc-nghiem-thu-danh-sach reuse
- twin: hoat-dong-nghiem-thu-danh-sach-detail pending_confirm
- auth: dang-nhap reuse · không enqueue
- OUT enqueue: Edit/Save/export/scores/media/filter

## Device AC (ids)
- AC-CNTDD-01..10 · dual · auth · miss/empty/error+retry · hide-null · km/dates ICT · twin reuse · no write/export/scores

## API / bind (ids only)
- GET patrol/nghiem-thu/{id} · BFF → NghiemThuController
- PathParam recordId · hide-null 14 fields · §D map none · §E GET refresh only
- OUT: invent path · POST/PUT/DELETE · ERP · mock NT-* · scores/media UI

## real-data
- §A/B cited · priorHash 313fdcda… · hash skip · cấm re-scan

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/STATUS.md
