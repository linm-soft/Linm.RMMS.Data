# Handoff compact — dev

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:45:00.000+07:00
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
analyHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
taskId: task_fcd8f700
autoApprove: ON
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page · dual native hub RO · Step 4b N/A
- API: GET cuc/zones/{code}/dashboard?from&to · BFF MobileApiProxy 1:1 · cấm invent · cấm ERP.*
- route: /cuc/:khuKey/van-hanh · native cuc-van-hanh · #sc-cuc-van-hanh · cuc-ops
- mfeStdUrl: — (**cấm**)
- cards: inspect→cuc-phien live · patrol/incident/work→toast sibling pending (pending_confirm · cấm list bind)
- VERIFY: iOS xcodegen+LinmRmms iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- next: /agent-qa* (e2eQa ON · sim 6.9" + emulator · Maestro) · **cấm** e2e@dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.name / Vận hành | NavTitle | LinmTopBar · GET |
| filterBtn / sheet | Lọc thời gian | FilterRow / BottomSheet | from/to · Today · Apply |
| cardPatrol/Inspect/Incident | Tuần đường/kiểm · Sự cố | HubTile | counts + nav |
| secWork + work×4 | Công việc | SectionLabel / HubTile | status qs |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | re-GET |
| navBack | back | BackButton | pop |
| skel | loading | Skeleton | 4 cards |

## Screens / zones (ids only)
- DES-MOB-CUC-VAN-HANH `#sc-cuc-van-hanh` · data-testid=cuc-ops
- zones: NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING · tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/ios/index.html#sc-cuc-van-hanh
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/android/index.html#sc-cuc-van-hanh

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: GET cuc/zones/{code}/dashboard · MobileApiProxy → CucBoardController
- Tasks: T-IOS-CVH done · T-AND-CVH done · T-BE n/a · T-QA-E2E pending
- AC: AC-CVH-01..12 · AC-OUT-01
- debt: cuc-khu entry missing · sibling list pending · soft cache skip
- OUT: invent API · CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export · sibling list bind · hardcode counts

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/task/cuc-van-hanh.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md
