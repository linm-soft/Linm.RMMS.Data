# Handoff compact — dev

schemaVersion: 1
feature: cuc-ha-tang
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T13:45:00.000+07:00
contentHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
analyHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
taskId: task_8310c942
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e @dev)

## Decisions
- changeScope: new_page · dual native sheet RO · cấm typed CRUD
- formPattern: N/A (chart+rows · no submit)
- API: reuse GET cuc/zones/{code}/infrastructure/{topic} · qs id? · BFF MobileApiProxy 1:1 · Step 4b N/A · cấm invent · cấm ERP.*
- chartKit: LinmChartHost dual · donut|bars · center Σ km · cấm type 3
- route: `/cuc/:khuKey/ha-tang/:topic` · native cuc-ha-tang · auth gate
- mfeStdUrl: — (**cấm**)
- entry: deep link ready · cuc-khu tile sibling pending_confirm (cấm auto start)
- offline soft cache: not enabled (optional)
- VERIFY: iOS xcodegen+xcodebuild iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.title / Hạ tầng | NavTitle | LinmTopBar · GET |
| navBack | back | BackButton | pop |
| chartHost | Biểu đồ | ChartHost | LinmChartHost donut\|bars |
| chartCenter | sum km | Text | blank → — |
| rowTitle / rowMeta / rowValue | rows[] | Text | LinmListRow · meta hide |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | no token / 404 / null |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | re-GET |
| busy | loading | Progress | aria-busy / LinmBusyOverlay |

## Screens / zones (ids only)
- `#sc-cuc-ha-tang` · data-testid=cuc-infra-detail
- zones: NAV · CHART · ROWS · EMPTY · ERROR · LOADING · tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/ios/index.html#sc-cuc-ha-tang
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/android/index.html#sc-cuc-ha-tang

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+topic(+id)
- BFF: GET cuc/zones/{code}/infrastructure/{topic} · MobileApiProxy → CucBoardController
- App base: {BffBase}/mobile-bff/api/v1
- Tasks: T-IOS-SHT done · T-AND-SHT done · T-BE n/a · T-QA-E2E pending
- AC: AC-SHT-01..10 · AC-OUT-01
- OUT: invent API · CRUD · chart type 3 · ERP · GIS · toolbar/export · overview · mfeStdUrl
- next: `/agent-qa*` (queued)

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/STATUS.md
- prior TL: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/handoff/team_lead-compact.md
