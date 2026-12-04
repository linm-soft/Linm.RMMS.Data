# Handoff compact — po

schemaVersion: 1
feature: van-de-checklist
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:30:00.000Z
taskId: task_f7f1aacb

## Decisions
- changeScope: new_page (native BY-URL `/van-de/checklist` · web IncidentChecklistConfigPage · **cấm** gộp van-de-moi ticks / van-de list)
- goal: 1 action = Admin mẫu checklist theo loại TS · pick → tabs/lines CRUD → confirm → reload
- filter: none · export: none · toolbar: none · shell tabs: none (asset search ≠ filter)
- device: GPS/Camera/Map n/a · Offline soft banner · JWT Admin delete · Dual iOS/Android
- API: GET asset-types · GET/POST/PATCH/DELETE incident/checklist tabs·lines · **cấm** invent van-de* / ERP.*
- open questions: GAP-MOB-VDC-DUAL/DEL/NAV/WIRE/PICK/CAT → Design/Dev · none block PO DoR
- autoApprove: ON · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Mẫu kiểm tra theo loại tài sản | LargeTitle | INC-CFG owns chrome |
| assetSearch/pick | Tìm loại TS · {name} | Text search · ListRow | GET asset-types · fold VN |
| tabs / checklist | tab.name · lines | Segment · EditRow | show · rename · up/down · Admin xóa |
| btnAddTab/Line | Thêm tab / hạng mục | Secondary / Primary | draft |
| checklist-confirm | Lưu / Xóa? | Confirm | name + Lưu/Hủy |
| delete | Xóa | RowAction danger | Admin only |
| export/CRUD typed | — | OUT | cấm invent |

## Screens / zones (ids only)
- INC-CFG · DES-MOB-INC-CFG · assetSearch · tabs · checklist · checklist-confirm
- reviewUrl= (Design next dual)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types
- GET incident/checklist?assetTypeCode=
- POST/PATCH/DELETE incident/checklist/tabs · lines
- OUT: invent van-de* · ERP.* · Excel · Kind A–G · van-de list / van-de-moi ticks
- peers: van-de=parent · van-de-moi=GET consumer keep · web-rmms-incident=cite
- T-*: (TL next)
- GAP-MOB-VDC-DUAL-01 / DEL-01 / NAV-01 / WIRE-01 / PICK-01 / CAT-01

## Device AC
- Offline soft · JWT Admin delete · Dual — PASS DoD §5–7 requirement · GPS/Camera/Map n/a

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/handoff/data_analy-compact.md
