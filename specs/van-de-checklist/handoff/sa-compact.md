# Handoff compact — sa

schemaVersion: 1
feature: van-de-checklist
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:55:00.000Z
taskId: task_9ee70359
slash: /agent-sa-mobile
mode: solution
changeScope: new_page
solution_confirm: approve
autoApprove: ON
e2eQa: ON
be_repo_confirm: rmms
contentHash: sha256:van-de-checklist-sa-sol-20261120
bffContentHash: sha256:van-de-checklist-bff-20261120
priorDesignHash: sha256:van-de-checklist-ch-20261120

## Decisions
- Sheet `#incCfgPage`/`INC-CFG`/`DES-MOB-INC-CFG` BY-URL `/van-de/checklist` · pick→tabs/lines CRUD→confirm→reload · **cấm** invent `api/v1/van-de*` / VanDeChecklistController / ERP.* / mfeStdUrl / bottom-sheet
- Domain reuse: GET integration/asset-types · GET/POST/PATCH/DELETE incident/checklist tabs·lines · BFF proxy catch-all
- **GAP-MOB-VDC-DEL-01:** Admin packageCode · hide delete · DELETE 403 banner
- **GAP-MOB-VDC-WIRE/NAV/PICK/CAT-01:** client wire UseCases · nav van-de · pick fold VN · catalog Segment>1 · **cấm** fake
- Step 4b **N/A** · GPS/Camera/Map n/a · Offline soft banner · Dual same contract · DUAL-01 Design closed
- peer van-de parent · van-de-moi GET consumer keep · **không** overwrite
- solution_confirm: **approve** · next: **team-lead** (`/agent-team-lead-mobile`) · e2e queued QA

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
- peerStdUrl: N/A · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types
- GET/POST/PATCH/DELETE incident/checklist tabs·lines
- OUT: invent van-de* · ERP.* · Excel · Kind A–G · Step 4b · mfeStdUrl
- T-VDC-IOS-01..03 · T-VDC-AND-01..03 · T-VDC-QA-01 · T-BE n/a
- next: /agent-team-lead-mobile · Dev dual · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-checklist-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/STATUS.md
