# Handoff compact — design

schemaVersion: 1
feature: tai-san-dieu-chinh
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:05:00.000Z
taskId: task_dfe05c96
slash: /agent-design-mobile
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:tsdc-ch-20261119a
analyHash: sha256:tsdc-ch-20261119a
hashSkip: yes

## Decisions
- changeScope: new_page (list + soft DELETE modal · Sửa→peer · **cấm** typed CRUD/PUT)
- formPattern: N/A (list + confirm modal · Leave dirty N/A)
- real_view_parity: v1
- design_confirm: approve (autoApprove=ON)
- Pattern: phone search AA-03 debounce 320ms · cards · pager pageSize=50 · AA-08 soft DELETE · **cấm** Kind B / FAB / export
- mfe / be: native dual · GET+DELETE `asset/road-assets` · BFF RoadAssetsMobileController · DOMAIN Asset · **cấm ERP.*** · **cấm** mfeStdUrl
- open questions: none
- hashSkip: yes · **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- next: SA · roleOnly stop here (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | debounce → GET search |
| list/row AA-04 | code/type/route | List/ListRow | GET size 50 |
| btnEdit AA-07 | Sửa | Button | → tai-san-danh-sach?id= |
| btnRemove AA-06 | Bớt | Button | open AA-08 |
| empty/error/retry AA-05 | … | Empty/Text/Button | **cấm** demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| mdConfirm AA-08 | Bớt | Modal+Button | DELETE soft · toast |

## Screens / zones (ids only)
- DES-MOB-ASSET-ADJUST `#sc-tai-san-dieu-chinh` · AA-03…AA-08 · data-testid=tai-san-dieu-chinh
- tabs: none · Pattern=List(+soft-delete modal) · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh
- peerStdUrl: — (native)
- Frame: iOS 390×844 · Android 412×915
- Grid/Report AC: N/A · Leave: N/A

## API / tasks (ids only)
- GET asset/road-assets (?search&page&pageSize=50)
- DELETE asset/road-assets/{id}
- FormMode↔API: N/A (list + soft DELETE)
- sibling enqueue: none (Sửa reuse · DELETE same-slug)
- later Dev: /agent-dev-ios + /agent-dev-android
- OUT: invent path · PUT · Kind B · export · FAB · ERP · mfeStdUrl · demoItems · re-scan · e2e

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-dieu-chinh-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/STATUS.md
