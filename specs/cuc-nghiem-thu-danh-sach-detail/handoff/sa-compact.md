# Handoff compact — sa

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach-detail
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T04:45:00.000Z
taskId: task_d0578a1b
priorTaskId: task_2b1589a3
contentHash: sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea
bffContentHash: sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea
realDataHash: sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea
autoApprove: ON
solution_confirm: approve
formPattern: N/A (detail RO · FormMode none)
changeScope: new_page

## Decisions
- changeScope: new_page · sheet RO hide-null · **cấm** typed CRUD / invent path / ERP / scores/media / mfeStdUrl
- mfe / be: BY-URL `/cuc/nghiem-thu/danh-sach/:id` · BE Patrol · BFF catch-all · GET `patrol/nghiem-thu/{id}`
- FormMode↔API: View RO → GET by id · Create/Edit n/a · write=none
- entity/migration: none · reuse `rmms_nghiem_thu` · Step 4b N/A
- TZ/XCO/SHARE: tz_display · xco_na · share_na
- Offline: error+retry · miss EmptyChrome · **cấm** demoItems / fake 200 · GPS n/a
- dual chrome: PH-10 · iOS+Android same zones · map:none
- twin: hoat-dong-nghiem-thu-danh-sach-detail = shared_action · pending_confirm · **cấm** fork/auto-start
- parent: cuc-nghiem-thu-danh-sach list row → detail · back pop
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết nghiệm thu / back | Text / BackButton | NAV · LOOKUP · list |
| code/template/route/km | Mã/Mẫu/Tuyến/KM | DetailField RO | hide-null · chainage |
| status/result/resultNote | Trạng thái/KQ/Ghi chú KQ | DetailField RO | hide-null |
| inspectedAt/workStarted/workEnded | Ngày/Bắt đầu/Kết thúc | DateText RO | ICT |
| assignee/zone/fieldInfo/note | Người/Khu/Hiện trường/Ghi chú | DetailField RO | coalesce |
| empty/error/retry/loading | … | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-DETAIL `#sc-cuc-nghiem-thu-danh-sach-detail` · PH-10 · data-testid=cuc-nghiem-thu-danh-sach-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none · map: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach-detail`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=sheet RO only · demo=N/A
- devSlash=`/agent-dev-ios` + `/agent-dev-android`

## API / tasks (ids only)
- FormMode↔API: View→GET `patrol/nghiem-thu/{id}` · CRUD n/a
- OUT: invent path · write · list GET · init-data · files · scores/media UI · ERP · NT BFF controller
- T-*: T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL · T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL · T-BE n/a · next=/agent-tl-mobile
- TZ=tz_display · XCO=xco_na · SHARE=share_na · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL · dual PH-10 · live GET by id · hide-null · cấm write/scores/media |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=cuc-nghiem-thu-danh-sach-detail taskId=task_d0578a1b -->
