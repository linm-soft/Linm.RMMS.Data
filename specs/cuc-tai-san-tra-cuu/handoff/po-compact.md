# Handoff compact — po

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T04:30:00.000Z
taskId: task_73023e22
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (list RO · **cấm** typed CRUD)
- formPattern: N/A (list RO)
- packKind: list · Grid AC N/A (phone cards) · Report AC N/A · Leave N/A
- mfe / be: BY-URL `/cuc/tai-san/tra-cuu` → AssetSearchListPage · BE Asset · BFF `RoadAssetsMobileController`
- query P1: `search` · `page` · `pageSize=20` · **cấm** Kind B type/zone / export
- thisAction: list `#sc-cuc-tai-san-tra-cuu` PH-01..05 only · 1 action=1 feature
- sibling pending_confirm: cuc-tai-san-tra-cuu-detail · hoat-dong-tai-san-tra-cuu
- open questions: none · hash skip analy · cấm re-scan demo

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | TopBar · PH-01 |
| navBack | (hub) | BackButton | → cuc-tai-san |
| search | Tìm mã / loại / tuyến | SearchText | PH-02 · GET search |
| list | danh sách | List | GET road-assets |
| row.code/name | Mã / Tên | Text | card |
| row.type | Loại | Chip | assetTypeLabel |
| row.route | Tuyến | Text | shownRouteName |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-04 |
| pager | Trang {page}/{total} | Pagination | PH-05 · size 20 |

## Screens / zones (ids only)
- PH-01..05 · `#sc-cuc-tai-san-tra-cuu` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · Design dual proto next
- Device AC: AC-D-01..12 · AC-F-01..08

## API / tasks (ids only)
- GET asset/road-assets (?search&page&pageSize=20)
- OUT: invent path · CRUD · GET {id} on list · Kind B filter · export · ERP · mfeStdUrl · demoItems
- Step 4b: N/A
- T-*: (TL next)
- nextRole: design · /agent-design-mobile

## UNCLEAR
- none on live `asset/road-assets`

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-real-data.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/STATUS.md
