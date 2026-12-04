# Handoff compact — po

schemaVersion: 1
feature: phat-hien
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:50:00.000Z
taskId: task_3eeece0b

## Decisions
- changeScope: new_page (native hub · FindingEntryPage SSOT · **cấm** typed CRUD / gộp FIND-*)
- formPattern: GET sessions → replace `/phat-hien/:sessionId` · empty CTA → `/tuan-kiem` · guest → login · **không** in-page list/form
- mfe / be: BY-URL `/phat-hien` · GET `patrol/sessions?status=Đang tuần&audience=self` · filter `patrolType=Tuần kiểm` · Mobile.Bff · DOMAIN Patrol · **cấm ERP.*** · **cấm** mfeStdUrl
- entry: home/Field · forward `?status=` to list
- ctx: created `docs/context/features/phat-hien.md` · GAP-MOB-PH-CTX-01 closed
- filter: none · export: none · toolbar: none · multi-pick: OUT
- autoApprove: ON · e2eQa: queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phiếu phát hiện | LargeTitle | TK-02 |
| loading / error | states | Loading/Error | cấm fake session |
| emptyTitle+hint | Chưa có đợt | Empty | + mở đợt tuần kiểm |
| btnToInspect | Về tuần kiểm | Button primary | → `/tuan-kiem` |
| resolve.sessionId | (nav) | Nav replace | first inspect active |
| guestLogin | Đăng nhập | Button primary | !auth |

## Screens / zones (ids only)
- TK-02 · data-des-id=TK-02
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50
- OUT on hub: findings CRUD · journal · session write · invent phat-hien · ERP.* · export
- peers enqueue: phat-hien-session · phat-hien-moi · phat-hien-review · phat-hien-sua · phat-hien-detail
- cite peer: tuan-kiem · web-rmms-cam-finding
- T-*: Design/TL next

## Device AC
- iOS 6.9" + Android emulator · dual §B · cấm hardcode sessionId
- E2E queued `/agent-qa*` only

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/phat-hien.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/handoff/data_analy-compact.md
