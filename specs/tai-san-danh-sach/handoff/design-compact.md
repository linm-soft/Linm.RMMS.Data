# Handoff compact — design

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T14:00:00.000Z
taskId: task_61479428
slash: /agent-design-mobile
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44
analyHash: sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44
hashSkip: yes

## Decisions
- changeScope: new_page (list+detail RO same-slug · **cấm** typed CRUD/PUT)
- formPattern: N/A (list+detail RO · Leave dirty N/A)
- real_view_parity: v1
- design_confirm: approve (autoApprove=ON)
- Pattern: phone search AL-03 debounce 320ms · cards · pager pageSize=50 · detail `?id=` · pin ban-do · **cấm** Kind B / FAB / export
- mfe / be: native dual · GET `asset/road-assets` + `/{id}` · BFF RoadAssetsMobileController · DOMAIN Asset · **cấm ERP.*** · **cấm** mfeStdUrl
- open questions: none
- hashSkip: yes · **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- next: SA · roleOnly stop here (GAP-PKT-ROLE-01)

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
- Frame: iOS 390×844 · Android 412×915
- Grid/Report AC: N/A · Leave: N/A

## API / tasks (ids only)
- GET asset/road-assets (?search&page&pageSize=50&type&zoneOrgCode)
- GET asset/road-assets/{id}
- FormMode↔API: N/A (RO)
- sibling enqueue: none (detail same-slug · ban-do reuse)
- later Dev: /agent-dev-ios + /agent-dev-android
- OUT: invent path · CRUD/PUT · Kind B · export · FAB · ERP · mfeStdUrl · demoItems · re-scan · e2e

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-danh-sach-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/STATUS.md
