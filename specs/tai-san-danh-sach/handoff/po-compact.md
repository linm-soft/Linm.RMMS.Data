# Handoff compact — po

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:50:00.000Z
taskId: task_e60266a9

## Decisions
- changeScope: new_page (list+detail RO same-slug · **cấm** typed CRUD / PUT)
- formPattern: N/A (list+detail RO · Leave dirty N/A)
- Grid AC / Report AC: N/A (list native RO)
- packKind: **list** confirmed · tabs: none
- mfe / be: native dual · GET `asset/road-assets` + `/{id}` · BFF `RoadAssetsMobileController` · BE Asset · **cấm ERP.*** · **cấm** mfeStdUrl
- query P1: search debounce 320ms · page · pageSize=50 · optional type/zoneOrgCode passthrough · **cấm** Kind B chips / export / FAB
- detail: same-slug `?id=` RO · pin → `ban-do?focus=` reuse · **cấm** enqueue sheet
- real-data: **cấm** demoItems · empty/error+retry only
- open questions: none (UNCLEAR none · hash skip · GAP-PO-DEMO-RESCAN-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách tài sản | Text | LOOKUP · detail.title |
| navBack | Quay lại | BackButton | list→tai-san · detail clear id |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AL-03 | Tìm mã / loại / tuyến… | SearchText | debounce → GET search |
| list AL-04 / row AL-06 | name/type/code·route·km | List/ListRow | GET size 50 · tap ?id= |
| empty/error/retry AL-05 | … | Empty/Text/Button | **cấm** demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| detail.* AL-11 | Chi tiết RO | ReadonlyField | GET /{id} · cấm PUT |
| pinMap AL-12 | Xem trên bản đồ | Button | → ban-do?focus= · disable !coords |
| detail empty AL-13 | notFound/loadError | EmptyChrome | retry |

controlHint cite: `specs/_data-analy/tai-san-danh-sach-control-hint.md`

## Screens / zones (ids only)
- `#sc-tai-san-danh-sach` · AL-03…AL-13
- Pattern: List (+detail same-slug) · FormMode none · tabs: none
- reviewUrl= (Design sau · dual file:// prototype)
- peerStdUrl= — (**cấm** mfeStdUrl)
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san/danh-sach` · alias `/asset/list`

## API / tasks (ids only)
- In-slug: GET asset/road-assets (?search&page&pageSize=50&type&zoneOrgCode) · GET asset/road-assets/{id}
- real-data §A/B: PASS · map: none (pin nav) · progress: list/detail refresh
- Device AC: offline error+retry · GPS N/A request · leave N/A · cấm native alert · guest gate · typography 13/≥16
- OUT: invent path · CRUD/PUT · Kind B filter · export · FAB · ERP · mfeStdUrl · demoItems
- sibling enqueue: none (detail same-slug · ban-do reuse · tai-san reuse)
- devSlash: /agent-dev-ios + /agent-dev-android
- Next: /agent-design-mobile
- Step 4b: N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/STATUS.md
