# Handoff compact — sa

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:30:00.000Z
taskId: task_cae36b90
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
changeScope: new_page

## Decisions
- changeScope: new_page (native) · web CucOpsPage live · cấm typed CRUD
- formPattern: N/A (hub KPI + date filter · no submit · toolbar/export none)
- API: reuse GET cuc/zones/{code}/dashboard?from&to · BFF MobileApiProxy 1:1 · cấm invent · cấm ERP.*
- App base: {BffBase}/mobile-bff/api/v1 · path không lặp prefix
- offline: optional soft last-200 cache key code|from|to · GPS N/A · no write queue
- Step 4b / migration: N/A (endpoint live)
- cards nav: patrol→giam-sat · inspect→cuc-phien · incident→van-de · work×4→cong-viec
- solution_confirm: approve (autoApprove=ON)
- entry: cuc-khu OpsCriterion → cucPaths.ops(zone)
- siblings: giam-sat / cuc-phien / van-de / cong-viec pending_confirm · cấm auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.name / Vận hành | NavTitle | GET name |
| filterBtn / sheet | Lọc thời gian | FilterRow / BottomSheet | from/to · Today · Apply |
| cardPatrol/Inspect/Incident | Tuần đường/kiểm · Sự cố | HubTile | counts + nav |
| secWork + work×4 | Công việc | SectionLabel / HubTile | status qs |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | catch + re-GET |
| navBack | back | BackButton | pop cuc-khu |
| skel | loading | Skeleton | 4 cards |

## Screens / zones (ids only)
- `#sc-cuc-van-hanh` · data-testid=cuc-ops
- zones: NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING · tabs: none
- reviewUrl: ui/prototype/{ios,android}/index.html#sc-cuc-van-hanh
- peerStdUrl: — · mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: GET cuc/zones/{code}/dashboard · MobileApiProxy → CucBoardController
- DTO: CucZoneDashboardDto · 7 counts + name/groupKey/from/to
- real-data §A/B: PASS · §D/E none · Step 4b N/A
- AC: AC-CVH-01..12 · AC-OUT-01
- next: /agent-team-lead-mobile (pending · GAP-PKT-ROLE-01)
- devSlash: /agent-dev-ios + /agent-dev-android
- OUT: invent API · CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export · sibling list bind · hardcode counts

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-real-data.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-van-hanh.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md
