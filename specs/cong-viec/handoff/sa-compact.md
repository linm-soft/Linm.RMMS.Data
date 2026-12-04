# Handoff compact — sa

schemaVersion: 1
feature: cong-viec
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:30:00.000Z
taskId: task_a74ee244
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:cong-viec-sa-list-20261120a
designContentHash: sha256:cong-viec-design-list-20261120a
bffContentHash: sha256:cong-viec-bff-20261120

## Decisions
- changeScope: new_page (native dual list GV-W · filter sheet+orgBand · hub qlHat · peer icons · **cấm** typed CRUD / export / ERP.*)
- formPattern: N/A (list + filter · no write mutate on primary DoD; `?mode=assign` embed · không list DoD)
- thisAction: List GV-W only · GET work-orders + road-routes/search · orgBand · hub qlHat · peer-nav/toast siblings
- stack: native_dual · BFF Mobile.Bff proxy catch-all · DOMAIN Maintenance · **cấm** CongViecController / invent api/v1/cong-viec
- Step 4b: N/A · migration: none · T-BE: n/a
- gates: tz_na · xco_na · share_na · offline=no write queue · GPS/camera/push=n/a · store N/A
- offline: empty/error toast · **cấm** fake rows / fake GET 200
- filter: sheet+orgBand · export: none · map: none · toolbar: filter
- kit: implement_kit (Design) · LargeTitle · orgBand · SearchField · HubRow · ListCard · IconButton · BottomSheet · Empty/Toast
- OUT: invent api · ERP.* · export · POST progress/comments · gộp siblings · Write MFE/native (SA)
- open questions: none · GAP-F-CV-01..03 closed · CV-04 siblings pending_confirm only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | GV-W |
| btnFilter | Lọc | Toolbar | filter.sheet + road-routes |
| orgBand | summary/group | Band | page.summary |
| search | Tìm kiếm công việc… | SearchField | GET search debounce |
| hubAssign | Giao việc xử lý | HubRow | qlHat only |
| card.* | title/org/facts/status | Card | WorkOrderDto → detail |
| act.* | chat/progress/log/estimate | Icon | sibling nav/toast |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-CV-LIST · GV-W · WORK-L · filter.sheet · row-mnt-hub · mnt-search · orgBand · DES-MOB-CV-ACTIONS
- filter=sheet+orgBand · export=none · tabs=none · toolbar=filter
- peerStdUrl= — · mfeStdUrl=cấm · data-list-surface=cards

## API / tasks (ids only)
- GET maintenance/work-orders?page=1&pageSize=50 (+ search/routeName/fromDate/toDate/group/incidentId/status/overdue) · default today ICT
- GET integration/road-routes/search (filter open)
- GET maintenance/work-orders/init-data (P2 opt)
- OUT: invent api/v1/cong-viec · ERP.* · POST progress/comments · export · detail/{id}
- enqueue: cong-viec-detail · cong-viec-tien-do · cong-viec-nhat-ky · cong-viec-trao-doi · uoc-luong · van-de
- T-*: T-IOS-CV-LIST · T-AND-CV-LIST · T-KIT implement_kit · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android

## Gates
- solution_confirm=approve · be_repo_confirm=Linm.RMMS.WebService
- tz_na · xco_na · share_na · offline no-queue · GPS n/a · Step4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/design-compact.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/po-compact.md
- data_analy compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/data_analy-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/STATUS.md
