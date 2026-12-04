# Handoff compact — sa

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: sa
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T14:05:00.000Z
taskId: task_0cb3f222
slash: /agent-sa-mobile
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44
analyHash: sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44

## Decisions
- changeScope: new_page (list+detail RO same-slug · **cấm** typed CRUD/PUT)
- formPattern: N/A (list+detail RO · Leave dirty N/A)
- solution_confirm: approve (autoApprove ON)
- FormMode↔API: List→GET road-assets · Detail `?id=`→GET /{id} · Create/Edit n/a
- entity/migration: none · reuse Asset `rmms_road_assets` · Step 4b N/A · T-BE n/a
- TZ: tz_na · XCO: xco_get_only · SHARE: tenant_keep
- mfe / be: native dual · BFF `RoadAssetsMobileController` · BE Asset · BackendRoot Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent path / mfeStdUrl
- query P1: search debounce 320ms · page · pageSize=50 · optional type/zoneOrgCode passthrough · **cấm** Kind B / export / FAB
- detail: same-slug RO · pin → ban-do?focus= · disable !coords · **cấm** device GPS
- offline: no write queue · error+retry · **cấm** demoItems / fake 200
- peer: cite web-rmms-asset-list · asset list · tai-san hub · ban-do · **cấm** overwrite
- open questions: none
- next: TL · roleOnly stop here (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách tài sản | Text | LOOKUP · detail.title |
| navBack | Quay lại | BackButton | list→tai-san · detail clear id |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AL-03 | Tìm mã / loại / tuyến… | SearchText | debounce → GET search |
| list/row AL-04/06 | name/type/code·route·km | List/ListRow | GET size 50 · tap ?id= |
| empty/error/retry AL-05 | … | Empty/Text/Button | **cấm** demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| detail.* AL-11 | Chi tiết RO | ReadonlyField | GET /{id} · cấm PUT |
| pinMap AL-12 | Xem trên bản đồ | Button | → ban-do?focus= · disable !coords |
| detail empty AL-13 | notFound/loadError | EmptyChrome | retry |

## Screens / zones (ids only)
- DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach` · AL-03…AL-13 · data-testid=tai-san-danh-sach
- tabs: none · Pattern=List(+detail same-slug) · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach
- peerStdUrl: — (native)

## API / tasks (ids only)
- FormMode↔API: List→GET asset/road-assets · Detail→GET /{id} · CRUD n/a
- GET asset/road-assets (?search&page&pageSize=50&type&zoneOrgCode)
- GET asset/road-assets/{id}
- OUT: invent path · CRUD/PUT · Kind B · export · FAB · ERP · mfeStdUrl · demoItems · init-data · summary
- Gates: TZ=tz_na · XCO=xco_get_only · SHARE=tenant_keep · migration=none
- T-*: T-IOS-TAI-SAN-DANH-SACH · T-AND-TAI-SAN-DANH-SACH · T-BE n/a
- next: /agent-tl-mobile · e2eQa queued QA
- sibling enqueue: none (detail same-slug · ban-do reuse · tai-san reuse)

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/STATUS.md
