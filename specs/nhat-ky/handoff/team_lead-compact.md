# Handoff compact — team_lead

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:15:00.000Z
taskId: task_5f51b73a
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:nhat-ky-control-hint-20261120
priorDesignHash: sha256:nhat-ky-control-hint-20261120
priorSaHash: sha256:nhat-ky-control-hint-20261120
bffContentHash: sha256:nhat-ky-bff-20261120
analyHash: sha256:nhat-ky-control-hint-20261120

## Decisions
- changeScope: new_page (hub JournalEntryPage · **cấm** typed CRUD / FilterBar/export / ERP.*)
- formPattern: N/A (hub resolver · journal POST/PUT = siblings)
- route_confirm: route_a (`/nhat-ky` → `#sc-nhat-ky`)
- thisAction: Hub only · GET×1 resolve · pick first patrolType=Tuần đường → replace session · miss empty + CTA tuan-duong · error no fake
- mfe / be: native_dual · **cấm** mfeStdUrl · invent NhatKyController · App→Bff only · Step 4b SKIP · T-BE n/a
- empty: live-only · **cấm** sample / fake session
- offline: error/toast · **cấm** invent queue API
- GPS/map/Camera: N/A hub
- kit: reuse shell dual (Empty · PrimaryButton · Toast) · kit_missing_confirm N/A · **không** T-KIT-*
- peer: cite web-rmms-cam-journal · **cấm** overwrite · **≠** cong-viec-nhat-ky / rpt-nhat-ky-*
- siblings: nhat-ky-session/moi/line · tuan-duong(CTA) (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | shell |
| loading | Đang tải… | Loading | GET boot |
| emptyTitle/Body | Chưa có ca / Mở ca… | Empty | no road |
| btnBackPatrol | Về tuần đường | PrimaryButton | → tuan-duong |
| sessionPick | (hidden) | — | pick → replace |
| loadError | Không tải được ca | Error | cấm fake |
| list/form/export | — | OUT | siblings |

## Screens / zones (ids only)
- DES-MOB-NK-HUB `#sc-nhat-ky` · TD-04 · loading · empty · error · hit-redirect
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/ios/index.html#sc-nhat-ky
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/android/index.html#sc-nhat-ky
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/nhat-ky`

## API / tasks (ids only)
- API-01 GET patrol/sessions (Đang tuần · self · pageSize=50) · client pick road
- T-NK-IOS-01..03 pending · T-NK-AND-01..03 pending · T-BE n/a · T-NK-QA-01 queued
- OUT: invent nhat-ky ctrl · journal write trên hub · ERP · mfeStdUrl · FilterBar · fake session · Step 4b
- Gaps: GAP-MOB-NK-HUB-01..06 → Dev
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile · GAP-PKT-ROLE-01 stop

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/task/nhat-ky.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md
