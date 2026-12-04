# Handoff compact — dev

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:05:00.000Z
taskId: task_7c763bce
contentHash: sha256:cttkd-detail-dev-dual-20261119
priorContentHash: sha256:cttkd-detail-tl-task-20261119-025330
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile
formPattern: N/A (detail RO · no submit)

## DoR
- dual detail PH-10 + list wire: PASS
- GET `patrol/findings/{id}` reuse BFF proxy: PASS
- builds: iOS xcodegen+xcodebuild iPhone 17 Pro · Android assembleW0Debug · BFF dotnet · **PASS**
- Step 4b / T-BE / invent API: N/A · SKIP
- UNCLEAR: none

## Decisions
- changeScope: new_page · sheet RO hide-null · **cấm** write/recheck/pinMap/ERP/mfeStdUrl/mock
- mfe / be: native · GET `{id}` · BFF catch-all reuse · Step 4b **N/A**
- route_a: list row → push detail + Id · deep link Id · Back list · twin share (no fork)
- Domain: `CucTuanTuanKiemDetail` + `findingDetail` mapper · `fetchFindingById`
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết phát hiện / Tuần kiểm | Text / BackButton | LinmTopBar |
| code/findingKind/status/hangMuc | Mã/Loại/TT/Hạng mục | DetailField RO | hide-null |
| km/side/scope/source/sessionRoute | KM/Phía/Phạm vi/Nguồn/Tuyến | DetailField RO | km span |
| dueAt/description | Hạn xử lý / Mô tả | DateText/Text RO | ICT · hide-null |
| empty/error/retry/loading | miss / loadError / Thử lại / busy | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-kiem-detail` · DES-MOB-PATROL-INSPECT-DETAIL · PH-10 · data-testid=cuc-tuan-tuan-kiem-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none · map: none
- peerStdUrl: — · mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: View RO → GET `patrol/findings/{id}`
- T-IOS-CTTKD-01 · T-AND-CTTKD-01 · T-SHARED-CTTKD-01: **done**
- T-BE / T-KIT / T-BFF invent: n/a · Step 4b N/A
- T-QA-CTTKD: pending · `/agent-qa-mobile`
- debt: none

## Builds
- iOS: xcodegen + xcodebuild iPhone 17 Pro · **PASS**
- Android: assembleW0Debug · **PASS**
- BFF: dotnet build · **PASS**

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md

## Handoff → QA
- Next: `/agent-qa-mobile` · Maestro slug `cuc-tuan-tuan-kiem-detail` · e2eQa ON
- Must: dual · hide-null · empty+retry · list wire · twin share · **cấm** mfeStdUrl / start:std

<!-- compact schemaVersion=1 role=dev feature=cuc-tuan-tuan-kiem-detail taskId=task_7c763bce -->
