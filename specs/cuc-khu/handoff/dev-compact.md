# Handoff compact — dev

schemaVersion: 1
feature: cuc-khu
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T19:10:00.000+07:00
contentHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
analyHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
taskId: task_3276debc
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e@dev)

## Decisions
- changeScope: new_page · hub 2-face RO · formPattern N/A
- API reuse: GET cuc/zones/{code} + GET cuc/zones/{code}/infrastructure · BFF MobileApiProxy 1:1 · Step 4b N/A · cấm invent · cấm ERP.* · cấm mfeStdUrl
- faces: work InfraDashboard · area ?mat=khu local · không API face-switch
- nativeRoute: cuc-khu · deep link /cuc/:khuKey · auth required
- sibling CTA: kpi/donut/office/summary → cuc-ha-tang · opsTile → cuc-van-hanh
- VERIFY: iOS xcodegen+build iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- T-BE n/a · next: /agent-qa* only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | zone name | NavTitle | LinmTopBar · GET zone |
| segWork / segArea | Dashboard · Khu QL | SegmentTab | LinmSegment · qs mat |
| kpi* / donut / office / summary | infra overview | HubTile / Chart / Summary | GET infra → ha-tang |
| opsTile + 4 metric | Vận hành | HubTile wide | GET zone → van-hanh |
| route* | Đoạn tuyến | Section / Text | area · routes[] |
| emptyInfra / routeEmpty / err / retry | chrome | Empty / Error / Button | no fake success |
| navBack | back | BackButton | pop parent |

## Screens / zones (ids only)
- DES-MOB-CUC-KHU `#sc-cuc-khu` · data-testid=cuc-khu
- zones: NAV · SEG · WORK · AREA · EMPTY · ERROR · LOADING
- states: work · area · loading · empty · emptyInfra · error
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/ios/index.html#sc-cuc-khu
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/android/index.html#sc-cuc-khu
- mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: RO GET zone + infra overview
- BFF: GET cuc/zones/{code} · GET cuc/zones/{code}/infrastructure · App base {BffBase}/mobile-bff/api/v1
- Tasks: T-IOS-CKH done · T-AND-CKH done · T-BE n/a · T-QA-E2E pending
- AC: CKH-AC-01..10 · AC-OUT-01
- OUT: invent API · CRUD · ERP · GIS · toolbar/export · dashboard/detail/board bind · mfeStdUrl · e2e@dev

## UNCLEAR
- none

## Debt
- parent board loadCucBoard → cucPaths.khu = parent feature
- optional soft last-200 cache not shipped

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/task/cuc-khu.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md
