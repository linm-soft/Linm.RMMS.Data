# Handoff compact — design

schemaVersion: 1
feature: cuc-phien
packKind: list
role: design
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:50:44.000Z
taskId: task_6d56c8c9
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native) · web CucInspectListPage live
- formPattern: N/A (read-only list · no submit)
- grid_standard: mobile_list_readonly · Kind B N/A · cấm LinErpListFilterBar / export / FAB
- real_view_parity: v1 · peerStdUrl=—
- hashSkip: yes · contentHash sha256:5867d2ec… · GAP-DES-DEMO-RESCAN-01
- mfe / be: GET patrol/sessions · Mobile.Bff proxy · cấm invent · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- Step 4b: Skip

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | LOOKUP dash.inspect |
| filterZone | khu·kỳ | QueryParams RO | zone/from/to |
| rowTitle | code\|\|route | Text ≥16 | GET |
| rowMeta | route·plannedDate | Text 13 | GET |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- DES-MOB-CUC-PHIEN `#sc-cuc-phien` · data-testid=cuc-inspect
- DES-MOB-CUC-PHIEN-FILTER · DES-MOB-CUC-PHIEN-ROW · EMPTY · ERROR
- tabs: none · entry: cuc-van-hanh tile inspect
- board: ios/index.html · android/index.html
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/ios/index.html#sc-cuc-phien
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/android/index.html#sc-cuc-phien
- peerStdUrl=— · states: ?empty=1 · ?fail=1

## API / tasks (ids only)
- FormMode↔API: read-only GET patrol/sessions (patrolType=Tuần kiểm · zoneOrgCode · fromDate · toDate · pageSize 500)
- BFF: mobile-bff proxy · resource patrol/sessions
- real-data §A/B: PASS · write=— · status chip OUT
- next: /agent-sa-mobile · Dev /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/review/demo-parity.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-real-data.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md
