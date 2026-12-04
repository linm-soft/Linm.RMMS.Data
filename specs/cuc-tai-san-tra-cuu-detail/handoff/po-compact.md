# Handoff compact — po

schemaVersion: 1
feature: cuc-tai-san-tra-cuu-detail
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:40:00.000Z
taskId: task_abf2ac55
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (sheet RO · **cấm** typed CRUD)
- formPattern: N/A (detail RO hide-null)
- packKind: sheet · Grid AC N/A · Report AC N/A · Leave N/A
- mfe / be: BY-URL `/cuc/tai-san/tra-cuu/:id` → AssetSearchDetailPage · BE Asset · BFF `RoadAssetsMobileController.GetById`
- API P1: GET `asset/road-assets/{id}` · pinMap → `/gis?focus={id}` khi coords · **cấm** invent export/edit/embed map
- thisAction: sheet `#sc-cuc-tai-san-tra-cuu-detail` PH-10 only · 1 action=1 feature
- sibling pending_confirm: hoat-dong-tai-san-tra-cuu-detail · ban-do/gis pin
- open questions: none · hash skip analy · cấm re-scan demo

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết tài sản | Text | LOOKUP detailTitle |
| navBack | (list) | BackButton | → cuc-tai-san-tra-cuu |
| code/name/type/route | Mã/Tên/Loại/Tuyến | DetailField RO | hide-null |
| km/status/gps/updated | KM/Trạng thái/Định vị/Cập nhật | DetailField RO | derived + LOOKUP |
| pinMap | Xem trên bản đồ | PrimaryButton | disabled !coords · gis |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-10 |
| loading | Đang tải… | Progress | LOOKUP |

## Screens / zones (ids only)
- PH-10 · `#sc-cuc-tai-san-tra-cuu-detail` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · Design dual proto next
- Device AC: AC-D-01..12 · AC-F-01..08

## API / tasks (ids only)
- GET asset/road-assets/{id}
- OUT: invent path · CRUD · list search on detail · export · embed map · ERP · mfeStdUrl · demoItems
- Step 4b: N/A
- T-*: (TL next)
- nextRole: design · /agent-design-mobile

## UNCLEAR
- none on live `asset/road-assets/{id}`

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-real-data.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/STATUS.md
