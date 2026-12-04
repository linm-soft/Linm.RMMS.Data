# Handoff compact — design

schemaVersion: 1
feature: van-de
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:35:00.000Z
taskId: task_db4ca65d
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:van-de-analy-20261119
contentHash: sha256:van-de-design-20261120

## Decisions
- changeScope: new_page (list INC-L · filter sheet+chips+orgBand · cards · FAB nav · **cấm** typed CRUD / export)
- formPattern: N/A (list + filter · no write on slug)
- thisAction: List INC-L only · segment list/map · filter persist · write-nav siblings
- parent: Home «Vấn đề» / shell Incident · back → trang-chu
- kit_missing_confirm: implement_kit · LargeTitle/TopBar · Segment · chips · orgBand · list card · FAB · bottom sheet · EmptyChrome · Toast dual
- mfe / be: native · GET incident/incidents (+ road-routes · optional patrol) · DOMAIN Incident · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- map: embed peer ban-do · cấm invent GeoJSON
- OUT: export · POST create/close/assign · invent api/v1/van-de · gộp siblings
- open questions: none · GAP-F-VD-01..03 closed · GAP-F-VD-04 siblings pending_confirm

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | INCIDENT_LOOKUP_STATIC |
| btnFilter | Lọc | Toolbar | filter.sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | write → checklist |
| segment | Danh sách / Bản đồ sự cố | Segment | map=peer Gis |
| orgBand | summary/group | Band | page.summary |
| chips | status/severity | Chip | ''/open · high/medium |
| banner.vis | Nhận diện sự cố | Banner | write → moi |
| card.* | title/type/place/… | Card | GET → detail |
| fabCreate | Tạo | FAB | write → moi |
| filter.sheet | search/route/kind/… | Bottom sheet | Today/Apply |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-VD-LIST · INC-L · filter.sheet · chips · orgBand · banner.vis · fabCreate · incident.map · card.*
- filter=sheet+chips+orgBand · export=none · tabs=none · toolbar=filter(+checklist)
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET incident/incidents · integration/road-routes/search · optional patrol
- OUT: invent api/v1/van-de · ERP.* · POST create/close/assign · export
- enqueue: van-de-moi · van-de-detail · van-de-checklist · van-de-trao-doi
- real-data §A/§B: PASS · map: embed peer
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/STATUS.md
