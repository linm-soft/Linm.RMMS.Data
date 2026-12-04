# Handoff compact — sa

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:05:00.000Z
taskId: task_465e9bf3
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:nhat-ky-control-hint-20261120
bffContentHash: sha256:nhat-ky-bff-20261120
priorDesignHash: sha256:nhat-ky-control-hint-20261120
analyHash: sha256:nhat-ky-control-hint-20261120

## Decisions
- changeScope: new_page (hub JournalEntryPage · **cấm** typed CRUD / FilterBar/export / ERP.*)
- formPattern: N/A (hub resolver · journal POST/PUT = siblings)
- domain: Patrol · reuse GET `patrol/sessions` · BFF catch-all · Step 4b SKIP
- thisAction: Hub only · GET×1 resolve · pick first patrolType=Tuần đường → replace session · miss empty + CTA tuan-duong · error no fake
- mfe / be: native_dual · **cấm** mfeStdUrl · invent NhatKyController · App→Mobile.Bff only
- empty/offline: live-only · **cấm** sample / fake session / invent queue API
- GPS/map: N/A hub · Camera N/A
- gates: TZ n/a hub · XCO forward-only · SHARE n/a
- peer: cite web-rmms-cam-journal · **cấm** overwrite · **≠** cong-viec-nhat-ky / rpt-nhat-ky-*
- siblings: nhat-ky-session/moi/line · tuan-duong(CTA) (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | LOOKUP |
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
- API-01 GET patrol/sessions (status=Đang tuần · audience=self · pageSize=50) · client pick road
- OUT: invent nhat-ky ctrl · journal write trên hub · ERP · mfeStdUrl · FilterBar · fake session
- T-NK-IOS-01..03 · T-NK-AND-01..03 · T-NK-QA-01 · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md
