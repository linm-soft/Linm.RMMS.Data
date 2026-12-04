# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-tuan-tuan-duong-detail
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T07:56:00.000Z
taskId: task_ee2fd070
contentHash: sha256:a3daad73+cttd-detail-tl-sheet-ro-20261119
priorContentHash: sha256:a3daad73+cttd-detail-sa-20261119
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile
formPattern: N/A (detail RO · no submit)

## DoR
- task MD: PASS · task/cuc-tuan-tuan-duong-detail.md
- T-IOS-CTTD-LIST-WIRE + T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL: PASS (assigned)
- T-AND-CTTD-LIST-WIRE + T-AND-CUC-TUAN-TUAN-DUONG-DETAIL: PASS (assigned)
- T-BE / T-KIT / Step 4b: n/a · T-BFF: reuse
- route_confirm: route_a · không invent URL HTTP owner
- UNCLEAR: none

## Decisions
- changeScope: new_page · formPattern: N/A (sheet RO hide-null)
- Pattern: PH-10 · LinmDetailField · **cấm** CRUD / export / check-in / map / nested
- mfe / be: native · GET `patrol/sessions/{id}` · BFF catch-all · DOMAIN Patrol · **cấm ERP.*** · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-KIT: **n/a** · T-BFF: **reuse** · Step 4b **SKIP**
- route_a: list `#sc-cuc-tuan-tuan-duong` row → push detail + Id (thay toast/stub) · Back list · twin share
- live: detail screen **MISSING** dual · list live · iOS AppRouter stub · Android toast pending · reuse `fetchSessionById` / `FetchPatrolSessionByIdUseCase` · **cấm** gộp `#sc-patrol-history-detail`
- twin: `hoat-dong-tuan-tuan-duong-detail` pending_confirm · **cấm** auto start
- next: /agent-dev-ios → /agent-dev-android · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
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
- DES-MOB-CTTDD `#sc-cuc-tuan-tuan-duong-detail` · PH-10 · data-testid=cuc-tuan-tuan-duong-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos/Android: prototype dual (design-compact)
- peerStdUrl: — · Grid/Report: N/A

## API / tasks (ids only)
- FormMode↔API: View RO → GET `patrol/sessions/{id}`
- OUT: invent path · list · write · check-ins · map · ERP · mfeStdUrl
- T-IOS-CTTD-LIST-WIRE + T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL: pending · `/agent-dev-ios`
- T-AND-CTTD-LIST-WIRE + T-AND-CUC-TUAN-TUAN-DUONG-DETAIL: pending · `/agent-dev-android`
- T-BE / T-KIT: n/a · T-BFF: reuse
- T-QA-CUC-TUAN-TUAN-DUONG-DETAIL: pending · `/agent-qa-mobile`
- deps: T-IOS-WIRE → T-IOS-DETAIL → T-AND-WIRE → T-AND-DETAIL → T-QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/task/cuc-tuan-tuan-duong-detail.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/STATUS.md

## Handoff → Dev
- Next: /agent-dev-ios · T-IOS-CTTD-LIST-WIRE + T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL · implement/ios.md
- Then: /agent-dev-android · T-AND-CTTD-LIST-WIRE + T-AND-CUC-TUAN-TUAN-DUONG-DETAIL · implement/android.md
- Must: dual · GET `{id}` · hide-null · list wire · empty+retry · cấm HistoryDetail chrome
- Must not: invent API · ERP · mfeStdUrl · CRUD/check-in/map · mock · Step 4b · e2e ở TL

<!-- compact schemaVersion=1 role=team_lead feature=cuc-tuan-tuan-duong-detail taskId=task_ee2fd070 -->
