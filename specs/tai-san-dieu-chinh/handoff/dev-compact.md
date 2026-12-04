# Handoff compact — dev

schemaVersion: 1
feature: tai-san-dieu-chinh
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:30:00.000Z
taskId: task_564cecd5
contentHash: sha256:tsdc-ch-20261119a
autoApprove: ON
e2eQa: ON (queued QA — cấm e2e@dev)

## Decisions
- changeScope: new_page (align AssetAdjust → pack · list+soft DELETE · Sửa→peer · **cấm** typed CRUD/PUT)
- formPattern: N/A (list + confirm modal)
- mfeStdUrl: — (native dual · **cấm** mfeStdUrl / yarn start:std)
- APIs: GET asset/road-assets (?search&page&pageSize=50) · DELETE /{id} soft · BFF RoadAssetsMobileController · Step 4b N/A · **cấm ERP.***
- ios: AssetAdjust → `#sc-tai-san-dieu-chinh` · guest/retry/pager · debounce 320 · Sửa→danh-sach?id= · hub tileAdjust wire · deep link `/tai-san/dieu-chinh`|/asset/adjust · xcodegen+iPhone17Pro **PASS**
- android: dual parity · assembleDebug **PASS** · BFF dotnet build **PASS**
- debt: none P1 · e2e queued `/agent-qa-mobile`
- next: QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | LOOKUP |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | debounce 320 |
| list/row AA-04 | code/type/route | List/ListRow | size 50 |
| btnEdit AA-07 | Sửa | Button | → tai-san-danh-sach?id= |
| btnRemove AA-06 | Bớt | Button | open AA-08 |
| empty/error/retry AA-05 | … | Empty/Text/Button | cấm demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| mdConfirm AA-08 | Bớt | Modal+Button | DELETE soft · toast |

## Screens / zones (ids only)
- DES-MOB-ASSET-ADJUST `#sc-tai-san-dieu-chinh` · AA-03…AA-08 · data-testid=tai-san-dieu-chinh · alias `#sc-asset-adjust` OK
- tabs: none · Pattern=List(+soft-delete modal)
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh

## API / tasks (ids only)
- FormMode↔API: List→GET · SoftDel→DELETE /{id} · CRUD n/a
- T-IOS-TAI-SAN-DIEU-CHINH: **PASS**
- T-AND-TAI-SAN-DIEU-CHINH: **PASS**
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-DIEU-CHINH: pending · `/agent-qa-mobile`
- OUT: invent path · PUT · Kind B · ERP · mfeStdUrl · demoItems · e2e@dev · hard delete

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=tai-san-dieu-chinh taskId=task_564cecd5 -->
