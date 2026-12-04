# Handoff compact — dev

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T14:15:00.000Z
taskId: task_4c3021d9
slash: /agent-dev-ios + /agent-dev-android
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e@dev)
contentHash: sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44

## Decisions
- changeScope: new_page (align live AssetList/Detail → pack · list+detail RO same-slug · **cấm** typed CRUD/PUT)
- formPattern: N/A (list+detail RO · Leave dirty N/A)
- mfeStdUrl: — (native dual · **cấm** mfeStdUrl / yarn start:std)
- APIs: GET `asset/road-assets` (?search&page&pageSize=50&type) · GET `asset/road-assets/{id}` · BFF RoadAssetsMobileController · DOMAIN Asset · Step 4b N/A · **cấm ERP.***
- Pattern: search AL-03 debounce **320ms** · pager pageSize=50 · detail `?id=` · pin ban-do disable !coords · guestGate · error+retry · **cấm** Kind B / FAB / export / demoItems
- hub: `#sc-tai-san` tileList → list (wired · cấm toast)
- route: `/tai-san/danh-sach` alias `/asset/list` · `#sc-tai-san-danh-sach`
- VERIFY: iOS xcodegen+LinmRmms iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- debt: none blocking · AssetHub legacy list nest kept · dual showAssetList bindings OK (hub mutex)
- next: QA · `/agent-qa-mobile` · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách tài sản | Text | shipped |
| navBack | Quay lại | BackButton | list→tai-san · detail clear id |
| guestGate/Login | Đăng nhập… | Empty+CTA | nextPath `/tai-san/danh-sach` · no GET |
| search AL-03 | Tìm mã / loại / tuyến… | SearchText | debounce 320 → GET |
| list/row AL-04/06 | name/type/code·route·km | List/ListRow | size 50 · tap ?id= |
| empty/error/retry AL-05 | … | Empty/Text/Button | cấm demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| detail.* AL-11 | Chi tiết RO | ReadonlyField | GET /{id} |
| pinMap AL-12 | Xem trên bản đồ | Button | ban-do?focus= · disable !coords |
| detail empty AL-13 | notFound/loadError | EmptyChrome | retry |

## Screens / zones (ids only)
- DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach` · AL-03…AL-13 · data-testid=tai-san-danh-sach · alias `#sc-asset-list` OK
- tabs: none · Pattern=List(+detail same-slug) · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach

## API / tasks (ids only)
- FormMode↔API: List→GET asset/road-assets · Detail→GET /{id} · CRUD n/a
- T-IOS-TAI-SAN-DANH-SACH: **PASS**
- T-AND-TAI-SAN-DANH-SACH: **PASS**
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-DANH-SACH: pending · `/agent-qa-mobile`
- OUT: invent path · CRUD · Kind B · ERP · mfeStdUrl · demoItems · e2e@dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=tai-san-danh-sach taskId=task_4c3021d9 -->
