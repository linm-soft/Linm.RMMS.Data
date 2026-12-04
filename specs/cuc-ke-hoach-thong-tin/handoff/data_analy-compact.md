# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T18:50:00.000Z

## Decisions
- changeScope: new_page (native) · web PlanInfoListPage live
- formPattern: N/A (list RO)
- mfe / be: cấm mfeStdUrl · BE `GET maintenance/work-orders` · Mobile.Bff proxy · DOMAIN Maintenance · cấm ERP.*
- packKind: list · phone search PH-02 · **không** Kind B LinErpListFilterBar / export
- open questions: none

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
- twin: /hoat-dong/ke-hoach/thong-tin (share page)

## API / tasks (ids only)
- GET `maintenance/work-orders` (?search&page&pageSize=20)
- detail GET `{id}` → sibling cuc-ke-hoach-thong-tin-detail
- enqueue pending_confirm: cuc-ke-hoach-thong-tin-detail · hoat-dong-ke-hoach-thong-tin
- real-data §A/B: PASS · map: none · progress: display-only

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ke-hoach-thong-tin.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
