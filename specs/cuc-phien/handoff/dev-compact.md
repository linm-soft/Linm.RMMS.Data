# Handoff compact — dev

schemaVersion: 1
feature: cuc-phien
packKind: list
role: dev
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T16:12:58.000Z
taskId: task_80c64d35
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e ở Dev)

## Decisions
- changeScope: new_page (native) · dual iOS+Android shipped
- formPattern: N/A (read-only list · no submit)
- grid_standard: mobile_list_readonly · Kind B N/A · cấm LinErpListFilterBar / FAB / export
- mfe / be: GET `patrol/sessions` · Mobile.Bff proxy · **cấm** invent · **cấm ERP.*** · **cấm** mfeStdUrl
- FormMode↔API: list → GET patrol/sessions (patrolType=Tuần kiểm · zoneOrgCode · fromDate · toDate · pageSize 500 · max 20)
- Step 4b: N/A · T-BE n/a · BFF code unchanged · `dotnet build` PASS
- entry: deep link `/cuc/phien?zone&from&to` · hub `cuc-van-hanh` tile pending (sibling)
- offline: error+retry · **cấm** demoItems · status chip OUT
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | LinmTopBar · LOOKUP |
| filterZone | khu·kỳ | QueryParams RO | Text strip |
| rowTitle | code\|\|route | Text ≥16 | LinmListRow |
| rowMeta | route·plannedDate | Text 13 | LinmListRow |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- DES-MOB-CUC-PHIEN `#sc-cuc-phien` · FILTER · ROW · EMPTY · ERROR
- reviewUrlIos/Android: ui/prototype/{ios,android}/index.html#sc-cuc-phien
- peerStdUrl: — · mfeStdUrl: —

## API / tasks (ids only)
- T-IOS-CUC-PHIEN · **done** · xcodegen + xcodebuild iPhone 17 Pro PASS
- T-AND-CUC-PHIEN · **done** · assembleDebug PASS
- T-BE-API/MIG: n/a
- next: `/agent-qa-mobile` · T-QA-CUC-PHIEN · yarn e2e-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement/ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/implement/ios.md
- implement/android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/implement/android.md
- team_lead-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md

## Debt
- cuc-van-hanh hub tile → push chưa wire (hub draft)
- status/coverage chip OUT · row-nav detail cấm P1
