# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:30:00.000+07:00
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
analyHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
taskId: task_d95d6cdb
autoApprove: ON
route_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (hub KPI + date filter · no submit)
- route_confirm: approve · `/cuc/:khuKey/van-hanh` · native `cuc-van-hanh`
- mfe / be: GET cuc/zones/{code}/dashboard?from&to · BFF MobileApiProxy 1:1 · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- T-IOS-CVH + T-AND-CVH = ready · T-BE-API/MIG = n/a
- entry: cuc-khu OpsCriterion → cucPaths.ops(zone)
- cards: patrol→giam-sat · inspect→cuc-phien · incident→van-de · work×4→cong-viec
- siblings pending_confirm: giam-sat / cuc-phien / van-de / cong-viec (cấm auto start · cấm list bind)
- offline: optional soft last-200 · GPS N/A · no write queue
- next: /agent-dev-ios rồi /agent-dev-android · QA queued `/agent-qa*`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.name / Vận hành | NavTitle | LinmTopBar · GET |
| filterBtn / sheet | Lọc thời gian | FilterRow / BottomSheet | from/to · Today · Apply |
| cardPatrol/Inspect/Incident | Tuần đường/kiểm · Sự cố | HubTile | counts + nav |
| secWork + work×4 | Công việc | SectionLabel / HubTile | status qs |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | re-GET |
| navBack | back | BackButton | pop cuc-khu |
| skel | loading | Skeleton | 4 cards |

## Screens / zones (ids only)
- DES-MOB-CUC-VAN-HANH `#sc-cuc-van-hanh` · data-testid=cuc-ops
- zones: NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING · tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/ios/index.html#sc-cuc-van-hanh
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/android/index.html#sc-cuc-van-hanh
- states: default · loading · empty · error · filter sheet

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: GET cuc/zones/{code}/dashboard · MobileApiProxy → CucBoardController
- Tasks: T-IOS-CVH ready · T-AND-CVH ready · T-BE n/a · T-QA-E2E pending
- AC: AC-CVH-01..12 · AC-OUT-01
- OUT: invent API · CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export · sibling list bind · hardcode counts · e2e@TL · auto-start siblings

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/task/cuc-van-hanh.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md
