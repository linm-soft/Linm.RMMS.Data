# Handoff compact — data_analy

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T18:54:00.000Z
taskId: task_fece9d2c

## Decisions
- changeScope: new_page (hub · dash count by type · **cấm** typed CRUD · **cấm** FilterBar/export)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/giam-sat/tai-san` → SuperviseAssetDashPage · BE `Linm.RMMS.WebService` Gis · BFF `GET gis/summary-by-type` · **cấm ERP.*** · **cấm** invent dash ctrl
- CTA/nav: typeRow → `tai-san-danh-sach?type=` · segMap → `ban-do` · guest → `dang-nhap` · back → `giam-sat`
- peer: ≠ AssetHub `tai-san` · ≠ `cuc-tai-san` · **cấm** primary `asset/road-assets/summary-by-type`
- open questions: LABEL-01 client label/icon · sibling list STATUS cite (PO)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Thông tin tài sản | NavTitle | LOOKUP |
| navBack | (giam-sat) | BackButton | parent list |
| guest*/Login | Đăng nhập… | Empty+CTA | → dang-nhap |
| segList/Map | Danh sách / Bản đồ | Segment | map → ban-do |
| totalLabel/Count | Tổng số | Text | Live totalCount/sum |
| typeRow* | loại · count | RichCard/ListRow | → danh-sach?type= |
| empty*/err*/Retry | empty · lỗi | Empty/Error | cấm fake |

## Screens / zones (ids only)
- GSTS-00..07 · `#sc-supervise-asset-dash` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/giam-sat/tai-san`

## API / tasks (ids only)
- GET gis/summary-by-type
- OUT: invent giam-sat-tai-san · ERP · mfeStdUrl · CRUD · FilterBar/export · gộp AssetHub
- sibling: tai-san-danh-sach=pending_confirm · ban-do=cite
- T-*: (PO/TL next) · Step 4b N/A

## real-data
- §A/B: yes · §D map: none on slug · §E: refresh only · POST=OUT

## UNCLEAR
- none on live gis/summary-by-type
- GAP-MOB-GSTS-LABEL-01 · NAV-01 sibling status

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tai-san-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tai-san-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tai-san-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-tai-san.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md
