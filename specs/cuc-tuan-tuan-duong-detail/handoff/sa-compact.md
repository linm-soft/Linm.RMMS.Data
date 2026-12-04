# Handoff compact — sa

schemaVersion: 1
feature: cuc-tuan-tuan-duong-detail
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T07:55:00.000Z
taskId: task_6db44fdc
priorTaskId: task_417dbc02
contentHash: sha256:a3daad73+cttd-detail-sa-20261119
bffContentHash: sha256:patrol-sessions-getbyid-20261119
priorContentHash: sha256:a3daad73+cttd-detail-design-20261119
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
formPattern: N/A (detail RO · no submit)
changeScope: new_page
lane: mobile

## Decisions
- changeScope: new_page · sheet RO hide-null · **cấm** typed CRUD / invent path / ERP / map / check-in / mfeStdUrl
- mfe / be: BY-URL `/cuc/tuan/tuan-duong/:id` · BE Patrol · BFF proxy catch-all · GET `patrol/sessions/{id}`
- FormMode↔API: View RO → API-01 GET by id · Retry=same
- entity/migration: none · reuse PatrolSession · Step 4b N/A
- TZ/XCO/SHARE: get_only · get_only · tenant_keep
- Offline: error+empty+retry · **cấm** demoItems / fake 200 · GPS/Camera/Push n/a
- dual chrome: PH-10 · iOS+Android same zones · tabs none
- twin: `hoat-dong-tuan-tuan-duong-detail` pending_confirm · **cấm** auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết tuần đường / Tuần đường | Text / BackButton | LinmTopBar |
| code/type/route/km/status | Mã/Loại/Tuyến/KM/TT | DetailField RO | hide-null |
| plannedDate/startedAt | Ngày tuần / Bắt đầu | DateText RO | ICT · hide-null |
| user/zone | Người tuần / Khu | DetailField RO | fallback derived |
| checkIns/coverage/note | Điểm / Phủ sóng / Ghi chú | DetailField RO | count · `{n}%` · hide-null · no nested |
| empty/error/retry/loading | miss / loadError / Thử lại / Đang tải… | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-duong-detail` · `DES-MOB-CTTDD` · `PH-10` · data-testid=cuc-tuan-tuan-duong-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong-detail`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=View RO · demo=N/A
- devSlash=`/agent-dev-ios` + `/agent-dev-android`

## API / tasks (ids only)
- FormMode↔API: View→GET `patrol/sessions/{id}` · CRUD n/a
- OUT: invent path · list · export · check-ins · plan-points · journal · book-sign · map · ERP · mfeStdUrl · demoItems
- T-*: T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL · T-AND-CUC-TUAN-TUAN-DUONG-DETAIL · T-BE n/a · next=/agent-tl-mobile
- TZ=get_only · XCO=get_only · SHARE=tenant_keep · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-CUC-TUAN-TUAN-DUONG-DETAIL · dual sheet PH-10 · live GET `{id}` · hide-null · cấm CRUD/check-in/map/list |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=cuc-tuan-tuan-duong-detail taskId=task_6db44fdc -->
