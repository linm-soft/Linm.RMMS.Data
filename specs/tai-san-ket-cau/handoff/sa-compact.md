# Handoff compact — sa

schemaVersion: 1
feature: tai-san-ket-cau
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:45:00.000Z
taskId: task_60a525c4

## Decisions
- changeScope: new_page (hub type-grid · **cấm** typed CRUD · **cấm** Kind B FilterBar/export/FAB)
- formPattern: N/A (hub · no submit)
- solution_confirm: approve (autoApprove ON)
- stack: native_dual · BFF AssetTypesMobileController · BE Integration asset-types · **cấm ERP.*** · **cấm** invent asset/kcht
- CTA/nav: back → tai-san · guest → trang-chu · tile → tai-san-danh-sach?type= (**done**)
- gates: tz_na · xco_na · share_na · offline=no queue · gps_na · store_na
- Step 4b: N/A · peer: cite web-rmms-asset-kcht · **≠** hang-muc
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
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/ios/index.html#sc-tai-san-ket-cau`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/android/index.html#sc-tai-san-ket-cau`
- peerStdUrl= — · demo=N/A · route `/tai-san/ket-cau` · alias `/asset/kcht`
- tabs: none

## API / tasks (ids only)
- GET integration/asset-types?page=1&pageSize=200
- OUT: invent asset/kcht · ERP · mfeStdUrl · CRUD · hardcode 32/36 · export · init-data/alias-map/{id}
- T-TSKC-01…05 · Step 4b N/A
- next: /agent-team-lead-mobile · e2e queued QA · devSlash /agent-dev-ios + /agent-dev-android

## Gates
- tz_na · xco_na · share_na · offline=no_queue · gps_na · camera_na · push_na · store_na

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/STATUS.md
