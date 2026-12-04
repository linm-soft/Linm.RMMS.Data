# Handoff compact — design

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:50:00.000Z
taskId: task_ea4e7af0
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native list RO) · web AcceptListPage live
- formPattern: N/A (list RO · search + pager · no write)
- grid_standard: mobile_list_readonly · Kind B N/A · cấm LinErpListFilterBar / export / FAB
- real_view_parity: v1 · peerStdUrl=—
- hashSkip: yes · contentHash sha256:5a79ecf10d966ec2… · GAP-DES-DEMO-RESCAN-01
- mfe / be: GET patrol/nghiem-thu (?search&page&pageSize=20) · Mobile.Bff catch-all · cấm invent · cấm ERP.* · cấm mfeStdUrl
- twin: hoat-dong-nghiem-thu-danh-sach = shared_action reuse · cấm fork
- detail: row tap nav-only → cuc-nghiem-thu-danh-sach-detail · không embed
- open questions: none
- Step 4b: Skip

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack/title | hub / Nghiệm thu | BackButton/NavTitle | PH-01 |
| searchInput/Btn | Tìm mã… / Tìm | SearchField/TextButton | PH-02 · page=1 |
| listHost + rows | code·route·status·result·km | List/Text/Chip | PH-03 · §B |
| empty/error/retry | copies | EmptyState/SecondaryButton | PH-04 |
| pager* | Trang {page}/{total} | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-LIST `#sc-cuc-nghiem-thu-danh-sach` · data-testid=cuc-nghiem-thu-danh-sach · PH-01..05
- DES-MOB-ACCEPT-SEARCH · CARD · PAGER
- tabs: none · entry: cuc-nghiem-thu tile · twin shared
- board: ios/index.html · android/index.html
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach
- peerStdUrl=— · states: ?empty=1 · ?fail=1 · ?loading=1 · #guest

## API / tasks (ids only)
- FormMode↔API: RO GET patrol/nghiem-thu · pageSize 20
- BFF: mobile-bff/api/v1 · resource patrol/nghiem-thu · cấm invent
- real-data §A/B: PASS · write=OUT list
- next: /agent-sa-mobile · Dev /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/html-to-native-map.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-real-data.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/STATUS.md
