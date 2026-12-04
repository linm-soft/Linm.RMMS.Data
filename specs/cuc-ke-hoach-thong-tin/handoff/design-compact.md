# Handoff compact — design

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:05:00.000Z
contentHash: sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd

## Decisions
- changeScope: new_page (native) · web PlanInfoListPage live
- formPattern: N/A (list RO)
- real_view_parity: v1
- design_confirm: approve (autoApprove=ON)
- Pattern: phone search PH-02 · cards · pager pageSize=20 · **cấm** Kind B / LinErpListFilterBar / export / FAB
- mfe / be: native · GET `maintenance/work-orders` · Mobile.Bff · DOMAIN Maintenance · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- hashSkip: yes · cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- siblings pending_confirm: cuc-ke-hoach-thong-tin-detail · hoat-dong-ke-hoach-thong-tin
- next: SA · roleOnly stop here (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin chung | Text | LOOKUP planInfo.title ≥16 |
| search | Tìm mã / tiêu đề / tuyến | SearchText | GET search · cấm workType= |
| searchBtn | Tìm | Button | submit page=1 |
| items[].code/title/workType/status/routeName/dueAt/progressPercent | … | Text/Chip/DateText | GET · progress display-only |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |
| navBack | Quay lại | BackButton | → cuc-ke-hoach |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=cuc-ke-hoach-thong-tin
- tabs: none · entry hub cuc-ke-hoach planInfo
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin
- peerStdUrl: — (native)
- real_view_parity: v1
- Grid/Report AC: N/A · Leave: N/A

## API / tasks (ids only)
- GET `maintenance/work-orders` (?search&page&pageSize=20)
- FormMode↔API: N/A (RO)
- detail GET `{id}` → sibling · cấm trên list
- enqueue: cuc-ke-hoach-thong-tin-detail · hoat-dong-ke-hoach-thong-tin = pending_confirm
- later Dev: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/review/demo-parity.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
