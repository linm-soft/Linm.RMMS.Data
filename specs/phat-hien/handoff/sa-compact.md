# Handoff compact — sa

schemaVersion: 1
feature: phat-hien
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:05:00.000Z
taskId: task_f42fc010
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:phat-hien-sa-hub-20261120a
bffContentHash: sha256:phat-hien-bff-hub-20261120a
priorDesignHash: sha256:phat-hien-des-hub-20261120a
analyHash: sha256:phat-hien-ctrl-hub-20261120a

## Decisions
- changeScope: new_page (hub FindingEntryPage · **cấm** typed CRUD / gộp FIND-* / ERP.*)
- formPattern: N/A (hub · GET sessions → replace `/phat-hien/:sessionId` · empty → `/tuan-kiem` · guest → login · **không** in-page list/form)
- domain: Patrol · reuse `patrol/sessions` · BFF catch-all · Step 4b SKIP · **cấm** invent PhatHienController
- thisAction: Hub resolve only · API-01 GET active self · client filter `patrolType=Tuần kiểm` · first match
- mfe / be: native_dual · App→Mobile.Bff only · **cấm** mfeStdUrl · App→RMMS trực tiếp
- empty: live-only [] / no inspect → Empty+btnToInspect · **cấm** fake session / sample / re-scan
- offline: GET fail → errorText · **cấm** invent queue API
- GPS: N/A hub · không block load · geo = child peers
- gates: TZ n/a hub · XCO forward-only · SHARE n/a
- peer: cite tuan-kiem · web-rmms-cam-finding · children enqueue riêng
- siblings: phat-hien-session/moi/review/sua/detail (pending · cấm start SA)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phiếu phát hiện | LargeTitle | TK-02 · LOOKUP |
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
- OUT: invent phat-hien · ERP · mfeStdUrl · findings CRUD · journal · session write · hardcode sessionId · multi-pick
- T-*: (TL next) · T-BE n/a · e2eQa queued QA only
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/STATUS.md
