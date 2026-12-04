# Handoff compact — design

schemaVersion: 1
feature: tai-san-ket-cau
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:30:00.000Z
taskId: task_48689364

## Decisions
- changeScope: new_page (hub type-grid · **cấm** typed CRUD · **cấm** Kind B FilterBar/export/FAB)
- formPattern: N/A (hub · no submit)
- design_confirm: approve (autoApprove ON)
- real_view_parity: v1 · AK-03…AK-06 · `#sc-tai-san-ket-cau`
- kit_missing_confirm: N/A (kit dual sẵn)
- mfe / be: native dual · BFF GET integration/asset-types · BE Integration · **cấm ERP.*** · **cấm** invent asset/kcht · **cấm** mfeStdUrl
- CTA/nav: back → tai-san · guest → trang-chu · tile → tai-san-danh-sach?type= (**done**)
- peer: cite web-rmms-asset-kcht · **≠** hang-muc · hash skip GAP-DES-DEMO-RESCAN-01
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết cấu hạ tầng | Text | LOOKUP |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AK-03 | Tìm loại… | SearchText | client fold |
| grid AK-04 / tile AK-06 | loại KCHT | HubTile+pict | Live · list?type= |
| empty/error/retry | … | Empty+Button | toast cấm alert |

## Screens / zones (ids only)
- DES-MOB-TSKC `#sc-tai-san-ket-cau` · AK-03…AK-06 · akGuestGate · akLoading
- formPattern=N/A · tabs:none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/ios/index.html#sc-tai-san-ket-cau`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/android/index.html#sc-tai-san-ket-cau`
- peerStdUrl= —
- Frame: iOS 390×844 · Android 412×915

## API / tasks (ids only)
- GET integration/asset-types?page=1&pageSize=200
- demo-parity: PASS (web AK-* · demo N/A) · ux-analy §1–§9 done
- OUT: invent asset/kcht · ERP · mfeStdUrl · CRUD · hardcode 32/36 · export
- next: /agent-sa-mobile · Step 4b N/A · e2e queued QA
- devSlash: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/html-to-native-map.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/android/index.html
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/STATUS.md
