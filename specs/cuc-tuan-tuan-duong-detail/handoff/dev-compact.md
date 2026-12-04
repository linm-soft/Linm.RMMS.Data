# Handoff compact — dev

schemaVersion: 1
feature: cuc-tuan-tuan-duong-detail
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T08:15:00.000Z
taskId: task_bd588b24
contentHash: sha256:a3daad73+cttd-detail-dev-dual-20261119
priorContentHash: sha256:a3daad73+cttd-detail-tl-sheet-ro-20261119
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile
formPattern: N/A (detail RO · no submit)

## DoR
- dual detail PH-10 + list wire: PASS
- GET `patrol/sessions/{id}` reuse: PASS
- builds: iOS xcodegen+xcodebuild iPhone 17 Pro · Android assembleW0Debug · BFF dotnet · **PASS**
- Step 4b / T-BE / invent API: N/A · SKIP
- UNCLEAR: none

## Decisions
- changeScope: new_page · sheet RO hide-null · **cấm** HistoryDetail chrome / CRUD / check-in / map / ERP / mfeStdUrl
- mfe / be: native · GET `{id}` · BFF catch-all reuse · Step 4b **N/A**
- route_a: list row → push detail + Id · deep link Id · Back list · twin share
- Domain: `CucTuanTuanDuongDetail` + `roadDetail` mapper · `fetchRoadSessionById` same endpoint
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết tuần đường / Tuần đường | Text / BackButton | LinmTopBar |
| code/type/route/km/status | Mã/Loại/Tuyến/KM/TT | DetailField RO | hide-null |
| plannedDate/startedAt | Ngày tuần / Bắt đầu | DateText RO | ICT · hide-null |
| user/zone | Người tuần / Khu | DetailField RO | fallback derived |
| checkIns/coverage/note | Điểm / Phủ sóng / Ghi chú | DetailField RO | count · `{n}%` · hide-null |
| empty/error/retry/loading | miss / loadError / Thử lại / Đang tải… | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-duong-detail` · DES-MOB-CTTDD · PH-10 · data-testid=cuc-tuan-tuan-duong-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- peerStdUrl: — · mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: View RO → GET `patrol/sessions/{id}`
- T-IOS/AND LIST-WIRE + DETAIL: **done**
- T-BE / T-KIT: n/a · T-BFF: reuse · Step 4b N/A
- T-QA-CUC-TUAN-TUAN-DUONG-DETAIL: pending · `/agent-qa-mobile`
- debt: none

## Builds
- iOS: xcodegen + xcodebuild iPhone 17 Pro · **PASS**
- Android: assembleW0Debug · **PASS**
- BFF: dotnet build · **PASS**

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/STATUS.md

## Handoff → QA
- Next: `/agent-qa-mobile` · Maestro slug `cuc-tuan-tuan-duong-detail` · e2eQa ON
- Must: dual · hide-null · empty+retry · list wire · **cấm** mfeStdUrl / start:std

<!-- compact schemaVersion=1 role=dev feature=cuc-tuan-tuan-duong-detail taskId=task_bd588b24 -->
