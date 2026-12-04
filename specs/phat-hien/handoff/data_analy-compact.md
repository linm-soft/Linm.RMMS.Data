# Handoff compact — data_analy

schemaVersion: 1
feature: phat-hien
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:42:00.000Z
taskId: task_52a881f3

## Decisions
- changeScope: new_page (native hub entry · web FindingEntryPage SSOT · **cấm** typed CRUD / gộp FIND-*)
- formPattern: resolve GET sessions → replace `/phat-hien/:sessionId` · empty CTA → `/tuan-kiem` · **không** in-page list/form
- mfe / be: BY-URL `/phat-hien` → FindingEntryPage · GET `patrol/sessions?status=Đang tuần&audience=self` · filter `patrolType=Tuần kiểm` · Mobile.Bff proxy · DOMAIN Patrol · **cấm ERP.***
- entry: home/Field · guest → login · forward `?status=` to list
- open questions: CTX `phat-hien.md` MISSING (GAP-MOB-PH-CTX-01) — PO tạo từ peer `web-rmms-cam-finding.md`; không block DoR analy
- filter: none · export: none · toolbar: none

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
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: auth/resolve/empty RO

## UNCLEAR
- none (CTX MISSING = GAP for PO · analy DoR PASS)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-action-tree.md
- ctx: MISSING → peer /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-cam-finding.md
