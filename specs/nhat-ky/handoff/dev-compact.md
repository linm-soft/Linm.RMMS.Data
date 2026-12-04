# Handoff compact — dev

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:45:00.000Z
taskId: task_d5820532
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:nhat-ky-control-hint-20261120
priorTlHash: sha256:nhat-ky-control-hint-20261120
bffContentHash: sha256:nhat-ky-bff-20261120
analyHash: sha256:nhat-ky-control-hint-20261120

## Decisions
- changeScope: new_page (hub JournalEntryPage · **cấm** typed CRUD / FilterBar/export / ERP.*)
- formPattern: N/A (hub resolver · journal POST/PUT = siblings)
- thisAction: Hub only · GET×1 resolve · pick first patrolType=Tuần đường + isActive → replace toast sibling · miss empty + CTA tuan-duong · error no fake
- mfe / be: native_dual · **cấm** mfeStdUrl · invent NhatKyController · App→Bff only · Step 4b SKIP · T-BE n/a
- empty/offline: live-only · **cấm** sample / fake session / invent queue API
- GPS/map/Camera: N/A hub
- kit: reuse shell dual (EmptyChrome · PrimaryButton · Toast/banner) · kit_missing_confirm N/A
- peer: cite web-rmms-cam-journal · **cấm** overwrite · **≠** cong-viec-nhat-ky
- siblings: nhat-ky-session/moi/line · tuan-duong(CTA) (pending_confirm · toast stub on hit)
- builds: iOS xcodegen+xcodebuild iPhone 17 Pro Max PASS · Android assembleDebug PASS · BFF dotnet build PASS
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | shell |
| loading | Đang tải… | Loading | GET boot |
| emptyTitle/Body | Chưa có ca / Mở ca… | Empty | no road |
| btnBackPatrol | Về tuần đường | PrimaryButton | → tuan-duong |
| sessionPick | (hidden) | — | pick → replace toast |
| loadError | Không tải được ca | Error | cấm fake |
| list/form/export | — | OUT | siblings |

## Screens / zones (ids only)
- DES-MOB-NK-HUB `#sc-nhat-ky` · TD-04 · loading · empty · error · hit-redirect(toast)
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/ios/index.html#sc-nhat-ky
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/android/index.html#sc-nhat-ky
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/nhat-ky`

## API / tasks (ids only)
- API-01 GET patrol/sessions (Đang tuần via isActive · self · pageSize=50 · patrolType=Tuần đường)
- T-NK-IOS-01..03 done · T-NK-AND-01..03 done · T-BE n/a · T-NK-QA-01 queued
- OUT: invent nhat-ky ctrl · journal write trên hub · ERP · mfeStdUrl · FilterBar · fake session · Step 4b
- Gaps: GAP-MOB-NK-HUB-01..06 closed Dev
- debt: sibling nhat-ky-session toast stub until sibling ships
- next: /agent-qa-mobile · GAP-PKT-ROLE-01 stop · **cấm** e2e ở Dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/implement/android.md
- prior tl: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md
