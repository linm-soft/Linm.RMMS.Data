# Handoff compact — sa

schemaVersion: 1
feature: van-de
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:42:00.000Z
taskId: task_b0043a3c
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:van-de-sa-sol-20261120
bffContentHash: sha256:van-de-analy-20261119
priorDesignHash: sha256:van-de-design-20261120

## Decisions
- changeScope: new_page (list INC-L · filter sheet+chips+orgBand · cards · FAB nav · **cấm** typed CRUD / ERP.* / export)
- formPattern: N/A (list + filter · no write on slug)
- domain: Incident · reuse `incident/incidents` · BFF catch-all + road-routes · Step 4b SKIP
- thisAction: List INC-L only · GET + filter · write-nav siblings · **không** gộp moi/detail/checklist/trao-doi
- mfe / be: native · **cấm** mfeStdUrl · App→Mobile.Bff only
- empty: live-only [] · **cấm** mock
- offline: GET fail → toast/retry · **cấm** invent queue / fake cache SSOT
- GPS: HasGps display only · map=peer ban-do · **cấm** invent GeoJSON · **cấm** fake GPS
- filter: sheet+chips+orgBand · export: none · demo: N/A
- gates: TZ display-local/filter-ICT · XCO forward-only · SHARE n/a
- siblings: van-de-moi · van-de-detail · van-de-checklist · van-de-trao-doi (pending_confirm · cấm start)
- open questions: none · GAP-F-VD-04 siblings pending_confirm

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | INCIDENT_LOOKUP_STATIC |
| btnFilter | Lọc | Toolbar | filter.sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | write → checklist |
| segment | Danh sách / Bản đồ | Segment | map=peer Gis |
| chips | status/severity | Chip | open · high/medium |
| orgBand | summary/group | Band | page.summary |
| banner.vis | Nhận diện sự cố | Banner | write → moi |
| card.* | title/type/place/… | Card | GET → detail |
| fabCreate | Tạo | FAB | write → moi |
| filter.sheet | search/route/kind/… | Bottom sheet | Apply → GET |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-VD-LIST · INC-L · filter.sheet · chips · orgBand · banner.vis · fabCreate · incident.map · card.*
- filter=sheet+chips+orgBand · export=none · toolbar=filter(+checklist)
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET incident/incidents
- API-02 GET integration/road-routes/search
- API-03/04 optional patrol sessions/findings
- OUT: invent api/v1/van-de · ERP.* · POST create/close/assign · export · invent GeoJSON
- T-VD-IOS-01..04 · T-VD-AND-01..04 · T-VD-QA-01 · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/STATUS.md
