# Handoff compact — data_analy

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:53:16.000Z
taskId: task_d811ff86

## Decisions
- changeScope: new_page (hub · JournalEntryPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub resolver · journal POST/PUT = siblings)
- mfe / be: BY-URL `/nhat-ky` → JournalEntryPage · BFF patrol proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent NhatKyController
- CTA/nav: hit → nhat-ky-session replace · empty → tuan-duong · moi/line từ session only
- peer: cite web-rmms-cam-journal · **cấm** overwrite · **≠** cong-viec-nhat-ky / rpt-nhat-ky-*
- open questions: none blocking · GAP-MOB-NK-HUB-01..06 in control-hint · CTX created (was missing)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | shell |
| loading | Đang tải… | Loading | GET boot |
| emptyTitle/Body | Chưa có ca / Mở ca… | Empty | no road active |
| btnBackPatrol | Về tuần đường | PrimaryButton | → tuan-duong |
| sessionPick | (hidden id) | — | pick ROAD → replace session |
| loadError | Không tải được ca | Error | cấm fake |
| list/form/export | — | OUT | siblings |

## Screens / zones (ids only)
- TD-04 · `#sc-nhat-ky` · loading · empty · error
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/nhat-ky`

## API / tasks (ids only)
- GET patrol/sessions (status=Đang tuần · audience=self · pageSize=50) · client pick patrolType=Tuần đường
- OUT: invent nhat-ky ctrl · journal-lines trên hub · ERP · mfeStdUrl · fake session
- sibling enqueue: nhat-ky-session/moi/line · tuan-duong(CTA)=pending_confirm
- T-*: (PO/TL next) · Step 4b N/A

## real-data
- §A/B: yes · §D map: none · §E: loading / hit-redirect / no-session / error

## UNCLEAR
- (none)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/nhat-ky.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md
