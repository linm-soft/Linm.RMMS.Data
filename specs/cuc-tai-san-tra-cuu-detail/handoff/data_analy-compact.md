# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tai-san-tra-cuu-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:35:00.000Z
taskId: task_9bc547e6

## Decisions
- changeScope: new_page (sheet RO · **cấm** typed CRUD)
- formPattern: N/A (detail RO hide-null)
- mfe / be: BY-URL `/cuc/tai-san/tra-cuu/:id` → AssetSearchDetailPage · BE `Linm.RMMS.WebService` Asset · BFF `RoadAssetsMobileController.GetById`
- API P1: GET `asset/road-assets/{id}` · pinMap → `/gis?focus={id}` khi coords · **cấm** invent export/edit
- open questions: none on live path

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
- demo=N/A

## API / tasks (ids only)
- GET asset/road-assets/{id}
- OUT: invent path · CRUD · list search on detail · export · ERP · mfeStdUrl
- sibling pending_confirm: hoat-dong-tai-san-tra-cuu-detail · ban-do/gis pin
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: nav (pin CTA) · §E: RO refresh only

## UNCLEAR
- none on live `asset/road-assets/{id}`

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tai-san-tra-cuu-detail.md
