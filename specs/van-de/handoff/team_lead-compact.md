# Handoff compact — team_lead

schemaVersion: 1
feature: van-de
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:45:00.000Z
taskId: task_d505a2f3
slash: /agent-tl-mobile
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: path
android_repo_confirm: path
contentHash: sha256:van-de-tl-task-20261120
contentHashPrior: sha256:van-de-sa-sol-20261120

## Decisions
- changeScope: new_page (list INC-L · filter sheet+chips+orgBand · cards · FAB nav · **cấm** typed CRUD / export / ERP.*)
- formPattern: N/A (list + filter · no write on slug)
- thisAction: List INC-L only · GET + filter query · write-nav siblings · map=peer ban-do
- route_a: Home «Vấn đề» + shell Incident → `/van-de` · back trang-chu · **cấm** mfeStdUrl
- DELTA reuse IncidentList/* (SHIPPED toast-filter) → Design sheet+chips+orgBand · `#sc-van-de`/`INC-L`
- T-BE n/a · Step 4b SKIP · live-only [] · **cấm** mock
- siblings: van-de-moi/detail/checklist/trao-doi pending_confirm · toast P1 · **cấm** start
- kit_missing_confirm: implement_kit · **không** T-KIT-*
- open questions: none · GAP-F-VD-04 siblings pending_confirm

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | INC-L |
| btnFilter | Lọc | Toolbar | filter.sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | write → checklist |
| segment | Danh sách / Bản đồ | Segment | map=peer ban-do |
| chips | status/severity | Chip | ''/open · high/medium |
| orgBand | summary/group | Band | page.summary |
| banner.vis | Nhận diện sự cố | Banner | write → moi |
| card.* | title/type/place/… | Card | GET → detail |
| fabCreate | Tạo | FAB | write → moi |
| filter.sheet | search/route/kind/… | Bottom sheet | Apply → GET |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-VD-LIST · INC-L · #sc-van-de · filter.sheet · chips · orgBand · banner.vis · fabCreate · incident.map · card.*
- filter=sheet+chips+orgBand · export=none · toolbar=filter(+checklist)
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L
- peerStdUrl= — · mfeStdUrl=cấm

## Tasks (ids)
- T-VD-IOS-01..04 · T-VD-AND-01..04 · T-VD-QA-01
- T-BE-API / T-BE-MIG = n/a · T-KIT-VD = n/a
- full: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/task/van-de.md

## API (ids only)
- API-01 GET incident/incidents (+ filter query)
- API-02 GET integration/road-routes/search
- API-03/04 optional patrol
- OUT: invent api/v1/van-de · ERP.* · POST create/close/assign · export · invent GeoJSON

## VERIFY
- task/ + compact + STATUS PASS · roleOnly team_lead
- cấm yarn build/e2e/start:std · cấm Step 4b · cấm implement native
- next: /agent-dev-ios → /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/task/van-de.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/STATUS.md
