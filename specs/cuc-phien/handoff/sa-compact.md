# Handoff compact — sa

schemaVersion: 1
feature: cuc-phien
packKind: list
role: sa
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T16:00:00.000Z
taskId: task_03ab7ffb
contentHash: sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d
bffContentHash: sha256:patrol-sessions-proxy-passthrough-list
changeScope: new_page
formPattern: N/A
solution_confirm: approve
autoApprove: ON
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native) · web CucInspectListPage live
- packKind: list · formPattern: N/A (read-only · no submit) · tabs: none
- mfe / be: GET `patrol/sessions` · Mobile.Bff proxy · cấm invent · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: list → API-01 GET `patrol/sessions` (patrolType=Tuần kiểm · zoneOrgCode · fromDate · toDate · pageSize 500 · max 20 pages)
- entity / migration: none / none · Step 4b N/A
- TZ / XCO / SHARE: tz_na / xco_na / share_na
- offline: error+retry · no queue · cấm demoItems
- GPS/camera/push: N/A · store: no localhost/LAN (GAP-SA-STORE-01)
- status chip / coveragePercent: OUT P1
- sibling enqueue: none (GAP-MOB-ACT-06/07)
- solution_confirm: approve (autoApprove ON)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | LOOKUP dash.inspect |
| filterZone | khu·kỳ | QueryParams RO | zone/from/to → GET |
| rowTitle | code\|\|route | Text ≥16 | GET items |
| rowMeta | route·plannedDate | Text 13 | GET |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- DES-MOB-CUC-PHIEN `#sc-cuc-phien` · FILTER · ROW · EMPTY · ERROR
- entry: cuc-van-hanh tile inspect
- reviewUrlIos/Android: ui/prototype/{ios,android}/index.html#sc-cuc-phien
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: read-only GET patrol/sessions · retry=same
- BFF: mobile-bff proxy · resource patrol/sessions
- entity/migration: none · TZ/XCO/SHARE: tz_na/xco_na/share_na
- T-BE-*: n/a
- next: `/agent-team-lead-mobile` · task/cuc-phien.md
- devSlash: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md
