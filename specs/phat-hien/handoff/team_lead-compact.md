# Handoff compact — team_lead

schemaVersion: 1
feature: phat-hien
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:46:00.000Z
taskId: task_505abaca
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:phat-hien-sa-hub-20261120a
priorDesignHash: sha256:phat-hien-des-hub-20261120a
priorSaHash: sha256:phat-hien-sa-hub-20261120a
bffContentHash: sha256:phat-hien-bff-hub-20261120a
analyHash: sha256:phat-hien-ctrl-hub-20261120a

## Decisions
- changeScope: new_page (hub FindingEntryPage · **cấm** typed CRUD / gộp FIND-* / ERP.*)
- formPattern: N/A (hub resolve · GET sessions → replace session · empty → /tuan-kiem · guest → login · **không** in-page list/form)
- route_confirm: route_a (`/phat-hien` → `#sc-phat-hien` · hit replace `/phat-hien/:sessionId`)
- thisAction: Hub only · GET×1 · filter patrolType=Tuần kiểm · first match · **không** findings CRUD/journal/session write trên hub
- mfe / be: native_dual · **cấm** mfeStdUrl · invent PhatHienController · App→Bff only · Step 4b SKIP · T-BE n/a
- empty: live-only [] / no inspect → Empty+btnToInspect · **cấm** fake/hardcode session
- offline: GET fail → errorText · **cấm** invent queue API
- GPS: N/A hub · không block load
- kit: reuse hub dual (cite tuan-kiem) · kit_missing_confirm N/A · **không** T-KIT-*
- peer: cite tuan-kiem · web-rmms-cam-finding · **cấm** overwrite
- siblings: phat-hien-session/moi/review/sua/detail (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phiếu phát hiện | LargeTitle | TK-02 |
| loading | Đang tải… | Loading | GET sessions |
| emptyTitle+hint | Chưa có đợt | Empty | + mở đợt tuần kiểm |
| btnToInspect | Về tuần kiểm | Button primary | → /tuan-kiem |
| errorText | (message) | Text error | toast/inline |
| resolve.sessionId | (nav) | Nav replace | first inspect |
| guestLogin | Đăng nhập | Button primary | !auth |

## Screens / zones (ids only)
- DES-MOB-PH-HUB `#sc-phat-hien` · TK-02 · loading · empty · error · guest · resolve
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/ios/index.html#sc-phat-hien
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/android/index.html#sc-phat-hien
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/phat-hien`

## API / tasks (ids only)
- API-01 GET patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50 · filter Tuần kiểm
- T-PH-IOS-01..03 pending · T-PH-AND-01..03 pending · T-BE n/a · T-PH-QA-01 queued
- OUT: invent phat-hien ctrl · ERP · mfeStdUrl · findings CRUD · journal · session write · hardcode sessionId · Step 4b
- Gaps: GAP-MOB-PH-NAV/SCR/API/ACT/KIT-01 → Dev
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile · GAP-PKT-ROLE-01 stop

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/task/phat-hien.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/STATUS.md
