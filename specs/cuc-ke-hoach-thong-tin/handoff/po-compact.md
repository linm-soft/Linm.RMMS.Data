# Handoff compact — po

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: po
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:55:00.000Z

## Decisions
- changeScope: new_page (native) · web PlanInfoListPage live
- formPattern: N/A (list RO)
- Pattern: List RO · phone search PH-02 · cards · pager pageSize=20
- Grid Kind B / Report AC: **N/A** · cấm LinErpListFilterBar / export / FAB
- mfe / be: cấm mfeStdUrl · GET `maintenance/work-orders` · Mobile.Bff · DOMAIN Maintenance · cấm ERP.*
- Leave dirty: N/A · Device AC: offline error+retry · auth gate · dual parity · typography 13/≥16
- controlHint cite: specs/_data-analy/cuc-ke-hoach-thong-tin-control-hint.md
- open questions: none · autoApprove ON

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Thông tin chung | Text | LOOKUP planInfo.title |
| search | Tìm mã / tiêu đề / tuyến | SearchText | GET search · cấm workType= |
| items[].code | Mã | Text | GET |
| items[].title | Tiêu đề | Text | title \|\| code |
| items[].workType | Loại việc | Chip | LOOKUP |
| items[].status | Trạng thái | Chip | LOOKUP |
| items[].routeName | Tuyến | Text | GET |
| items[].dueAt | Hạn | DateText | ICT |
| items[].progressPercent | Tiến độ | Text | display % · no PATCH |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=cuc-ke-hoach-thong-tin
- tabs: none · entry hub cuc-ke-hoach planInfo
- twin: /hoat-dong/ke-hoach/thong-tin (share · pending_confirm)
- detail: cuc-ke-hoach-thong-tin-detail (row · pending_confirm)
- grid_standard: N/A · reviewUrl: Design

## API / tasks (ids only)
- GET `maintenance/work-orders` (?search&page&pageSize=20)
- detail GET `{id}` → sibling · cấm trên list
- enqueue pending_confirm: cuc-ke-hoach-thong-tin-detail · hoat-dong-ke-hoach-thong-tin
- real-data §A/B: PASS · progress: display-only
- next: design · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
