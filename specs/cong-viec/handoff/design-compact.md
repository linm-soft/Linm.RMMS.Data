# Handoff compact — design

schemaVersion: 1
feature: cong-viec
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:25:00.000Z
taskId: task_05bc0753
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:cong-viec-control-hint-20261120
contentHash: sha256:cong-viec-design-list-20261120a

## Decisions
- changeScope: new_page (native dual list GV-W · filter sheet+orgBand · hub qlHat · peer icons · **cấm** typed CRUD / export / ERP.*)
- formPattern: N/A (list + filter · no write mutate on primary DoD; `?mode=assign` in-slug embed · không list DoD)
- thisAction: List GV-W only · search · filter sheet · orgBand · cards → detail · peer-nav siblings · hub qlHat
- parent: trang-chu / shell Work · back → trang-chu
- kit_missing_confirm: implement_kit · LargeTitle/TopBar · funnel · orgBand · SearchField · HubRow · ListCard · IconButton · BottomSheet · Empty/Toast
- mfe / be: native · GET maintenance/work-orders · road-routes/search · Mobile.Bff · DOMAIN Maintenance · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- filter: sheet+orgBand · export: none · map: none · toolbar: filter
- OUT: invent api/v1/cong-viec · ERP.* · export · POST progress/comments · gộp siblings
- open questions: none · GAP-F-CV-01..03 closed · CV-04 siblings enqueue only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | GV-W |
| btnFilter | Lọc | Toolbar | filter.sheet |
| orgBand | summary/group | Band | page.summary |
| search | Tìm kiếm công việc… | SearchField | GET search |
| hubAssign | Giao việc xử lý | HubRow | qlHat only |
| card.* | title/org/facts/status | Card | → detail |
| act.* | chat/progress/log/estimate | Icon | sibling nav |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-CV-LIST · GV-W · WORK-L · filter.sheet · row-mnt-hub · mnt-search · orgBand · DES-MOB-CV-ACTIONS · data-list-surface=cards
- filter=sheet+orgBand · export=none · tabs=none · toolbar=filter
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/ios/index.html#GV-W
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/android/index.html#GV-W
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET maintenance/work-orders · integration/road-routes/search · opt init-data
- OUT: invent api/v1/cong-viec · ERP.* · POST progress/comments · export
- enqueue: cong-viec-detail · cong-viec-tien-do · cong-viec-nhat-ky · cong-viec-trao-doi · uoc-luong · van-de
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/STATUS.md
