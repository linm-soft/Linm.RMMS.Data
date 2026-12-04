# Handoff compact — dev

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach-detail
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:48:33.000Z
taskId: task_4659be78
contentHash: sha256:cntdd-detail-dev-dual-20261119
priorContentHash: sha256:cntdd-detail-tl-task-20261119-045000
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile
formPattern: N/A (detail RO · no submit)

## DoR
- dual detail PH-10 + list wire: PASS
- GET `patrol/nghiem-thu/{id}` reuse BFF proxy: PASS
- builds: iOS xcodegen+xcodebuild iPhone 17 Pro · Android assembleDebug · BFF dotnet · **PASS**
- Step 4b / T-BE / invent API: N/A · SKIP
- UNCLEAR: none

## Decisions
- changeScope: new_page · sheet RO hide-null · **cấm** write/scores/media/ERP/mfeStdUrl/mock
- mfe / be: native · GET `{id}` · BFF catch-all reuse · Step 4b **N/A**
- route_a: list row → push detail + Id · Back list · twin `hoat-dong-nghiem-thu-danh-sach-detail` shared_action pending_confirm (no fork)
- Domain: reuse `NghiemThuDetail` + `FetchNghiemThuDetailUseCase` · display mapper hide-null 14
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết nghiệm thu / Nghiệm thu | Text / BackButton | LinmTopBar |
| code/template/route/km | Mã/Mẫu/Tuyến/KM | DetailField RO | hide-null · km chainage |
| status/result/resultNote | Trạng thái/KQ/Ghi chú KQ | DetailField RO | init-data labels |
| inspectedAt/workStarted/workEnded | Ngày/Bắt đầu/Kết thúc | DateText RO | ICT |
| assignee/zone/fieldInfo/note | Người/Khu/Hiện trường/Ghi chú | DetailField RO | coalesce |
| empty/error/retry/loading | miss / loadError / Thử lại / busy | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-nghiem-thu-danh-sach-detail` · DES-MOB-ACCEPT-DETAIL · PH-10 · data-testid=cuc-nghiem-thu-danh-sach-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none · map: none
- peerStdUrl: — · mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: View RO → GET `patrol/nghiem-thu/{id}`
- T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL · T-AND-… · T-SHARED-…: **done**
- T-BE / T-KIT / T-BFF invent: n/a · Step 4b N/A
- T-QA-CUC-NGHIEM-THU-DANH-SACH-DETAIL: pending · `/agent-qa-mobile`
- debt: deep-link `/{id}` resolver chưa mở rộng (entry list row đủ AC)

## Builds
- iOS: xcodegen + xcodebuild iPhone 17 Pro · **PASS**
- Android: assembleDebug · **PASS**
- BFF: dotnet build · **PASS**

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/STATUS.md

## Handoff → QA
- Next: `/agent-qa-mobile` · Maestro slug `cuc-nghiem-thu-danh-sach-detail` · e2eQa ON
- Must: dual · hide-null · empty+retry · list wire · twin reuse · **cấm** mfeStdUrl / start:std

<!-- compact schemaVersion=1 role=dev feature=cuc-nghiem-thu-danh-sach-detail taskId=task_4659be78 -->
