# Handoff compact — design

schemaVersion: 1
feature: van-de-checklist
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:45:00.000Z
taskId: task_7a656242
slash: /agent-design-mobile
changeScope: new_page
formPattern: IncidentChecklistConfig admin · INC-CFG · pick→tabs/lines CRUD→confirm
real_view_parity: v1
peerStdUrl: N/A

## Decisions
- packKind=`sheet` → full screen `#incCfgPage` / `DES-MOB-INC-CFG` · **cấm** bottom-sheet
- Title «Mẫu kiểm tra theo loại tài sản» · back → van-de · **≠** van-de-moi ticks
- filter/export/toolbar: none · catalog tabs only when >1
- Proto query: `?empty=1` · `?fail=1` · `?admin=0`
- kit_missing: LargeTitle/TopBar · search · ListRow · Segment · EditRow · confirm · banner **approve**
- design_confirm: **approve** (autoApprove ON)
- hash skip: contentHash sha256:van-de-checklist-ch-20261120 · **no rescan** (`GAP-DES-DEMO-RESCAN-01`)
- GAP-MOB-VDC-DUAL-01 **closed** · DEL/WIRE/NAV/PICK/CAT → SA/Dev
- next: **sa** (`/agent-sa-mobile`) · e2e queued QA
- UNCLEAR: none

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
- `#incCfgPage` · `INC-CFG` · `DES-MOB-INC-CFG` · `#assetSearch` · `#assetPickList` · `#tabs` · `#checklist` · `#checklist-confirm` · `#errorBanner` · `#btnAddTab` · `#btnAddLine`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/android/index.html`
- peerStdUrl: N/A · real_view_parity: v1 · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types
- GET/POST/PATCH/DELETE incident/checklist tabs·lines
- OUT: invent van-de* · ERP.* · Excel · Kind A–G · van-de list / van-de-moi ticks
- T-*: (TL next)
- GAP-MOB-VDC-DEL-01 / WIRE-01 / NAV-01 / PICK-01 / CAT-01 → SA/Dev · DUAL-01 closed

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-real-data.md
- po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/po/requirement.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/STATUS.md
