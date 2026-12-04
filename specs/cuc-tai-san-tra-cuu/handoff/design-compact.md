# Handoff compact — design

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:45:00.000Z
contentHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
taskId: task_48f9f8f4
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (native) · web AssetSearchListPage live
- formPattern: N/A (list RO)
- real_view_parity: v1
- design_confirm: approve (autoApprove=ON)
- Pattern: phone search PH-02 · cards · pager pageSize=20 · **cấm** Kind B / LinErpListFilterBar / export / FAB
- mfe / be: native · GET `asset/road-assets` · Mobile.Bff RoadAssetsMobileController · DOMAIN Asset · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- hashSkip: yes · cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- siblings pending_confirm: cuc-tai-san-tra-cuu-detail · hoat-dong-tai-san-tra-cuu
- next: SA · roleOnly stop here (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | LOOKUP assetSearch.title ≥16 |
| search | Tìm mã / loại / tuyến | SearchText | GET search · cấm Kind B |
| searchBtn | Tìm | Button | submit page=1 |
| items[].code/name/type/route | … | Text/Chip | GET · assetTypeLabel · shownRouteName |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |
| navBack | Quay lại | BackButton | → cuc-tai-san |

## Screens / zones (ids only)
- DES-MOB-ASSET-SEARCH-LIST `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · data-testid=cuc-tai-san-tra-cuu
- tabs: none · entry hub cuc-tai-san assetSearch
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu
- peerStdUrl: — (native)
- real_view_parity: v1
- Grid/Report AC: N/A · Leave: N/A

## API / tasks (ids only)
- GET `asset/road-assets` (?search&page&pageSize=20)
- FormMode↔API: N/A (RO)
- detail GET `{id}` → sibling · cấm trên list
- enqueue: cuc-tai-san-tra-cuu-detail · hoat-dong-tai-san-tra-cuu = pending_confirm
- later Dev: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/review/demo-parity.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/STATUS.md
