# Handoff compact — team_lead

schemaVersion: 1
feature: cong-viec
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:35:00.000Z
taskId: task_c6f65e40
slash: /agent-tl-mobile
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: path
android_repo_confirm: path
contentHash: sha256:cong-viec-tl-task-20261120a
contentHashPrior: sha256:cong-viec-sa-list-20261120a

## Decisions
- changeScope: new_page (list GV-W · filter sheet+orgBand · cards · hub qlHat · peer icons · **cấm** typed CRUD / export / ERP.*)
- formPattern: N/A (list + filter · no write on primary DoD; `?mode=assign` embed · không list DoD)
- thisAction: List GV-W only · GET work-orders + road-routes/search · orgBand · hub qlHat · peer-nav/toast siblings
- route_a: Home «Công việc» + shell Work → `/cong-viec` · back trang-chu · **cấm** mfeStdUrl
- T-BE n/a · Step 4b SKIP · live-only [] · **cấm** mock
- siblings: cong-viec-detail/tien-do/nhat-ky/trao-doi · uoc-luong · van-de pending_confirm · toast P1 · **cấm** start
- kit_missing_confirm: implement_kit · **không** T-KIT-*
- open questions: none · GAP-F-CV-04 siblings pending_confirm

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | GV-W |
| btnFilter | Lọc | Toolbar | filter.sheet |
| orgBand | summary/group | Band | page.summary |
| search | Tìm kiếm công việc… | SearchField | GET search |
| hubAssign | Giao việc xử lý | HubRow | qlHat only |
| card.* | title/org/facts/status | Card | GET → detail |
| act.* | chat/progress/log/estimate | Icon | sibling nav |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-CV-LIST · GV-W · WORK-L · filter.sheet · row-mnt-hub · mnt-search · orgBand · DES-MOB-CV-ACTIONS
- filter=sheet+orgBand · export=none · toolbar=filter
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/ios/index.html#GV-W
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/android/index.html#GV-W
- peerStdUrl= — · mfeStdUrl=cấm

## Tasks (ids)
- T-CV-IOS-01..04 · T-CV-AND-01..04 · T-CV-QA-01
- T-BE-API / T-BE-MIG = n/a · T-KIT-CV = n/a
- full: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/task/cong-viec.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/task/route_confirm.md

## API (ids only)
- API-01 GET maintenance/work-orders (+ filter query · default today ICT)
- API-02 GET integration/road-routes/search
- API-03 GET maintenance/work-orders/init-data (P2 opt)
- OUT: invent api/v1/cong-viec · ERP.* · POST progress/comments · export · CongViecController

## VERIFY
- task/ + route_confirm + compact + STATUS PASS · roleOnly team_lead
- cấm yarn build/e2e/start:std · cấm Step 4b · cấm implement native
- next: /agent-dev-ios → /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/task/cong-viec.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/STATUS.md
