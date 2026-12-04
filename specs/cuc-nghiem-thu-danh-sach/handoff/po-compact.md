# Handoff compact — po

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T03:45:25.000Z
taskId: task_55b3d3ce

## Decisions
- changeScope: new_page · list RO · **cấm** typed CRUD / FAB / Kind B / export / invent path / ERP / mfeStdUrl / demoItems
- formPattern: N/A (list RO)
- API P1: GET patrol/nghiem-thu (?search&page&pageSize=20)
- Entry: hub cuc-nghiem-thu → list · Back → hub · row → detail sibling
- open questions: none · hash skip analy reuse

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nghiệm thu | Text | LOOKUP accept.title |
| navBack | (hub) | BackButton | → cuc-nghiem-thu |
| search | Tìm mã / tuyến / kết quả | SearchText | PH-02 |
| list | danh sách NT | List | GET patrol/nghiem-thu |
| row.code/route/status/result/km | … | Text/Chip | DTO · ẩn empty |
| empty/error/retry | … | EmptyChrome/Button | PH-04 |
| pager | Trang {page}/{total} | Pagination | PH-05 · size 20 |

## Screens / zones (ids only)
- PH-01..05 · `#sc-cuc-nghiem-thu-danh-sach` · tabs=none
- reviewUrl= (Design next) · peerStdUrl= — · demo=N/A

## Action tree (ids)
- this: cuc-nghiem-thu-danh-sach (list RO)
- pending_confirm: cuc-nghiem-thu-danh-sach-detail · hoat-dong-nghiem-thu-danh-sach
- same-slug chrome: search/pager/empty/retry/back — không enqueue

## Device AC (ids)
- AC-01 hub→list · AC-02 GET bind · AC-03 search · AC-04 empty · AC-05 error+retry · AC-06 pager20 · AC-07 row→detail nav · AC-08 back hub · AC-09 no FAB/KindB · AC-10 dual parity

## real-data
- §A/B: yes · §D map: none · §E: list refresh only · OUT: init-data/files/CRUD/{id}

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/handoff/data_analy-compact.md
