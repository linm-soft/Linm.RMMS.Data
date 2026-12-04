# Handoff compact — design

schemaVersion: 1
feature: tai-san
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:20:00.000Z
taskId: task_dbab16ca

## Decisions
- changeScope: new_page (hub · wallet Live + 5 tiles + rowGis + AH-07 · **cấm** typed CRUD/FilterBar/export/FAB)
- formPattern: N/A (hub · no submit)
- design_confirm: approve (autoApprove ON)
- real_view_parity: v1 · AH-02…AH-07 · `#sc-tai-san`
- kit_missing_confirm: N/A (kit dual sẵn)
- mfe / be: native dual · BFF 3 GET · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent asset-hub · **cấm** mfeStdUrl
- GAP-F-TS-01/02: walletTitle first route / `—` · walletSub Live totalCount · **cấm** «32»
- sibling: toast VN pending_confirm · rowGis **nav** ban-do done · **cấm** GAP-MOB-ACT-06 start
- peer: cite asset-hub · **≠** cuc-tai-san · hash skip GAP-DES-DEMO-RESCAN-01
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tài sản | Text | LOOKUP |
| navBack | Trang chủ | BackButton | → trang-chu |
| btnReload | Làm mới | IconButton | re-GET 3 |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| wallet.* | Hồ sơ / route / count | Wallet | AH-02..04 Live |
| tileKcht..Adjust | 5 tiles | HubTile | toast sibling |
| rowGis | Xem bản đồ | ListRow | → ban-do done |
| pending* | Draft + CTA | ListRow/Button | AH-07 ẩn khi 0 |
| toast.* | load/cand/sibling | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TS `#sc-tai-san` · AH-02…AH-07 · guestGate
- formPattern=N/A · tabs:none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/ios/index.html#sc-tai-san`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/android/index.html#sc-tai-san`
- peerStdUrl= —
- Frame: iOS 390×844 · Android 412×915

## API / tasks (ids only)
- GET integration/road-routes/search · GET integration/asset-types · GET ai-vision/asset-candidates?status=Draft
- demo-parity: PASS · ux-analy §1–§9 done
- OUT: invent asset-hub · ERP · mfeStdUrl · CRUD hub · gộp cuc-tai-san
- next: /agent-sa-mobile · Step 4b N/A · e2e queued QA
- devSlash: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/html-to-native-map.md
- parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/review/demo-parity.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/android/index.html
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
