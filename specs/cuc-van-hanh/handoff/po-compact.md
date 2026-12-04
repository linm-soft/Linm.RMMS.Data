# Handoff compact — po

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:17:30.000Z
taskId: task_dce2bca9
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
changeScope: new_page

## Decisions
- changeScope: new_page (native) · web CucOpsPage live · cấm typed CRUD
- formPattern: N/A (hub KPI + date filter · no submit · toolbar/export none)
- mfe / be: web `/cuc/:khuKey/van-hanh` · BFF/BE `GET cuc/zones/{code}/dashboard?from&to` · cấm ERP.*
- DoD: mở hub = GET 7 counts thật + filter kỳ + nav sibling query · dual empty/error/retry
- entry: cuc-khu OpsCriterion → cucPaths.ops(zone)
- cards: patrol→giam-sat · inspect→cuc-phien · incident→van-de · work×4→cong-viec
- sibling: giam-sat / cuc-phien / van-de / cong-viec = pending_confirm · cấm auto start
- autoApprove ON · e2eQa queued QA only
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

## Screens / zones (ids only)
- `#sc-cuc-van-hanh` · `data-testid=cuc-ops`
- tabs: none · Pattern: Hub KPI · Leave: N/A
- entry: cuc-khu OpsCriterion
- peerStdUrl: — · reviewUrl: Design `ui/prototype/{ios,android}/index.html`
- Grid/Report AC: N/A · Device AC: AC-CVH-01…12 · AC-OUT-01

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: `GET cuc/zones/{code}/dashboard` · MobileApiProxy → CucBoardController
- real-data §A/B: PASS · §D map none · §E none
- tasks: T-CVH-UI/SA/TL/DEV-IOS/DEV-AND/QA
- `devSlash`: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-van-hanh.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/handoff/data_analy-compact.md
