# Handoff compact — dev

schemaVersion: 1
feature: tai-san-ket-cau
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T15:22:00.000Z
taskId: task_d96b012a
slash: /agent-dev-ios + /agent-dev-android
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e@dev)
contentHash: sha256:tsk-d96b012a+assetTypes200+ak03-06+tileKchtWire+route_a

## Decisions
- changeScope: new_page (hub type-grid Live · **cấm** typed CRUD · **cấm** Kind B/export/FAB)
- formPattern: N/A (hub · no submit)
- mfeStdUrl: — (native dual · **cấm** mfeStdUrl / yarn start:std)
- APIs: GET `integration/asset-types?page=1&pageSize=200` · BFF AssetTypesMobileController · DOMAIN Integration · Step 4b N/A · **cấm ERP.*** · **cấm** invent asset/kcht
- Pattern: search AK-03 client fold · grid AK-04 · tile AK-06 → list?type= · guestGate · error+retry · toast cấm alert · **cấm** hardcode 32/36 / demoItems
- hub: `#sc-tai-san` tileKcht → `#sc-tai-san-ket-cau` (wired · cấm toast) · **≠** hang-muc `#sc-asset-kcht`
- route: `/tai-san/ket-cau` alias `/asset/kcht` · Back → tai-san
- VERIFY: iOS xcodegen+LinmRmms iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- debt: none blocking · AssetHub→hang-muc dashboard kept (≠ this pack)
- next: QA · `/agent-qa-mobile` · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết cấu hạ tầng | Text | shipped |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AK-03 | Tìm loại… | SearchText | client fold |
| grid AK-04 / tile AK-06 | loại KCHT | HubTile+pict | Live · list?type= |
| empty/error/retry | … | Empty+Button | toast cấm alert |

## Screens / zones (ids only)
- DES-MOB-TSKC `#sc-tai-san-ket-cau` · AK-03…AK-06 · akGuestGate · akLoading
- tabs: none · Pattern=Hub type-grid · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/ios/index.html#sc-tai-san-ket-cau
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/android/index.html#sc-tai-san-ket-cau
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: Hub→GET integration/asset-types · CRUD n/a
- T-IOS-TAI-SAN-KET-CAU: **PASS**
- T-AND-TAI-SAN-KET-CAU: **PASS**
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-KET-CAU: pending · `/agent-qa-mobile`
- OUT: invent asset/kcht · CRUD · Kind B · ERP · mfeStdUrl · demoItems · hardcode 32/36 · e2e@dev · gộp hang-muc

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=tai-san-ket-cau taskId=task_d96b012a -->
