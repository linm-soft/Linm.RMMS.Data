# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-patrol-inspect
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a
writtenAt: 2026-11-14T09:15:00.000Z
taskId: task_8efa931d

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Patrol findings + reviewed-journal-lines + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/tuan` patrolInspect · giữ nhãn+sub · bỏ «Chưa có màn hình.» · → `/cuc/tuan/tuan-kiem`
- Twin: `/hoat-dong/tuan` + list `/hoat-dong/tuan/tuan-kiem` nếu hàng có · cấm nút anh em (patrolRoad out)
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET patrol/findings?sessionId= (+ detail RO) · GET sessions/{id}/reviewed-journal-lines · picker GET sessions?patrolType=Tuần kiểm · cấm invent PhPatrolInspect* · cấm POST/PUT/DELETE P1
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC patrolInspect+patrolInspectSub
- filterBar: N/A · GPS out · bare `/tuan-kiem` out từ hub
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SESSION-ID · NOTE-SCOPE · NOTE-PEER-ROAD · NOTE-OLD-ROUTE · NOTE-WRITE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolInspect | patrolInspect/Sub | Button/Nav | → `/cuc/tuan/tuan-kiem` |
| session.picker | Tuần kiểm | Select/List | sessions?patrolType=Tuần kiểm |
| list.sessionId | sessionId | Query | required for findings |
| list.row | kind/status/km/hangMuc | ListRow | RO findings |
| journal.lines | reviewed | ListRow RO | reviewed-journal-lines |
| detail | PatrolFindingDto RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-inspect · product `/cuc/tuan/tuan-kiem`

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/findings?sessionId=&page&pageSize
- GET …/patrol/findings/{id} RO
- GET …/patrol/sessions/{id}/reviewed-journal-lines
- GET …/patrol/sessions?patrolType=Tuần kiểm (picker)
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SESSION-ID · NOTE-SCOPE · NOTE-PEER-ROAD · NOTE-OLD-ROUTE · NOTE-WRITE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-patrol-inspect.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/STATUS.md
