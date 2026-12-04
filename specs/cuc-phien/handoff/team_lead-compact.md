# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-phien
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T16:05:00.000Z
taskId: task_a37e7969
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native) · web CucInspectListPage live
- formPattern: N/A (read-only list · no submit)
- grid_standard: mobile_list_readonly · Kind B N/A · cấm LinErpListFilterBar / export / FAB
- pack: T-IOS-CUC-PHIEN · T-AND-CUC-PHIEN · T-BE-API/MIG=n/a · T-KIT=n/a · T-QA-CUC-PHIEN
- mfe / be: GET `patrol/sessions` · Mobile.Bff proxy · cấm invent · cấm ERP.* · cấm mfeStdUrl
- route_a: cuc-van-hanh tile inspect → `#sc-cuc-phien` · query zone/from/to RO · back hub
- Step 4b: N/A · migration none · sibling enqueue none
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | LinmTopBar |
| filterZone | khu·kỳ | QueryParams RO | Text strip · cấm filter bar |
| rowTitle | code\|\|route | Text ≥16 | LinmListRow |
| rowMeta | route·plannedDate | Text 13 | LinmListRow |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- DES-MOB-CUC-PHIEN `#sc-cuc-phien` · FILTER · ROW · EMPTY · ERROR
- tabs: none · entry: cuc-van-hanh tile inspect
- reviewUrlIos/Android: ui/prototype/{ios,android}/index.html#sc-cuc-phien
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: list → GET `patrol/sessions` (patrolType=Tuần kiểm · zoneOrgCode · fromDate · toDate · pageSize 500)
- T-IOS-CUC-PHIEN · `devSlash=/agent-dev-ios` · deps=SA+route_a
- T-AND-CUC-PHIEN · `devSlash=/agent-dev-android` · deps=SA+route_a
- T-BE-API / T-BE-MIG: n/a
- T-QA-CUC-PHIEN · `/agent-qa-mobile` · deps=T-IOS+T-AND
- next: Dev dual → QA (e2e queued)

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/task/cuc-phien.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/design-compact.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/html-to-native-map.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md
