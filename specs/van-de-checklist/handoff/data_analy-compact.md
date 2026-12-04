# Handoff compact — data_analy

schemaVersion: 1
feature: van-de-checklist
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:18:52.000Z
taskId: task_39107987

## Decisions
- changeScope: new_page (sheet INC-CFG · pick asset + tabs/lines CRUD · **cấm** typed Kind A–G / export invent)
- formPattern: IncidentChecklistConfig admin · owns chrome «Mẫu kiểm tra theo loại tài sản»
- mfe / be: BY-URL `/van-de/checklist` → IncidentChecklistConfigPage · GET asset-types · GET/POST/PATCH/DELETE `incident/checklist` tabs·lines · Incident domain · **cấm ERP.***
- parent: van-de toolbar btnChecklist · back → van-de
- siblings: van-de · van-de-moi (GET ticks consumer) · van-de-detail · van-de-trao-doi — **không** enqueue this turn
- peer: web-rmms-incident — **không** overwrite
- CTX: created docs/context/features/van-de-checklist.md this run
- open questions: GAP-MOB-VDC-DUAL-01 Design proto · GAP-MOB-VDC-DEL-01 Admin delete gate · replace iOS toast stub
- filter: none · export: none · toolbar: none (asset search ≠ filter bar)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Mẫu kiểm tra theo loại tài sản | LargeTitle | INC-CFG owns chrome |
| assetSearch | Tìm loại tài sản | Text search | GET asset-types · fold VN |
| assetPickRow | {name} | ListRow | pick → load checklist |
| tabs | tab.name | Segment | >1 tab |
| checklist rows | show · name · up/down · sửa · xóa | EditRow | data-field=checklist |
| btnAddTab / btnAddLine | Thêm tab / Thêm hạng mục | Secondary / Primary | draft |
| checklist-confirm | Lưu / Xóa? | Confirm block | name + Lưu/Hủy |
| delete | Xóa | RowAction danger | Admin only |
| export/CRUD typed | — | OUT | cấm invent |

## Screens / zones (ids only)
- INC-CFG · assetSearch · tabs · checklist · checklist-confirm · DES-MOB-INC-CFG
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types
- GET incident/checklist?assetTypeCode=
- POST incident/checklist/tabs · PATCH/DELETE …/tabs/{id}
- POST incident/checklist/lines · PATCH/DELETE …/lines/{id}
- OUT: invent api/v1/van-de* · Excel/export · van-de list/create ticks UI
- enqueue: none
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: pick→catalog→draft→write→reload · Admin delete

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de-checklist.md
- peer: docs/context/features/van-de.md · van-de-moi.md
