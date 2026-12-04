# Handoff compact — sa

schemaVersion: 1
feature: cuc-tai-san-tra-cuu-detail
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T05:50:00.000Z
taskId: task_38299536
priorTaskId: task_5bcc5388
contentHash: sha256:road-assets-id+mobile-bff-getbyid+sa-sheet-ro
bffContentHash: sha256:road-assets-id+mobile-bff-getbyid
priorContentHash: sha256:9bbb10c0+cts-detail-design-20261119
autoApprove: ON
solution_confirm: approve
formPattern: N/A (detail RO · no submit)
changeScope: new_page

## Decisions
- changeScope: new_page · sheet RO hide-null · **cấm** typed CRUD / invent path / ERP / embed map / mfeStdUrl
- mfe / be: BY-URL `/cuc/tai-san/tra-cuu/:id` · BE Asset · BFF `RoadAssetsMobileController.GetById` · GET `asset/road-assets/{id}`
- FormMode↔API: View RO → API-01 GET by id · Retry=same · pinMap=local nav `/gis?focus={id}`
- entity/migration: none · reuse Asset · Step 4b N/A
- TZ/XCO/SHARE: get_only · get_only · tenant_keep
- Offline: error+empty+retry · **cấm** demoItems / fake 200 · GPS display-only lat+lng
- dual chrome: PH-10 · iOS+Android same zones · tabs none
- open questions: none
- siblings pending_confirm: hoat-dong-tai-san-tra-cuu-detail · ban-do/gis pin · **cấm** auto start

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết tài sản / Tra cứu tài sản | Text / BackButton | LinmTopBar |
| code/name/type/route | Mã/Tên/Loại/Tuyến | DetailField RO | hide-null · name hide =code |
| km/status/gps/updated | KM/Trạng thái/Định vị/Cập nhật | DetailField RO | derived + LOOKUP |
| pinMap | Xem trên bản đồ | PrimaryButton | disabled !coords · gis nav |
| empty/error/retry/loading | … | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tai-san-tra-cuu-detail` · `DES-MOB-ASSET-SEARCH-DETAIL` · `PH-10` · data-testid=cuc-tai-san-tra-cuu-detail
- zones: NAV · FIELDS · PIN · EMPTY · LOADING · tabs: none
- reviewUrlIos=`…/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu-detail`
- reviewUrlAndroid=`…/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu-detail`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=View RO · demo=N/A
- devSlash=`/agent-dev-ios` + `/agent-dev-android`

## API / tasks (ids only)
- FormMode↔API: View→GET `asset/road-assets/{id}` · CRUD n/a · pinMap local
- OUT: invent path · list search · export · embed map · ERP · mfeStdUrl · demoItems
- T-*: T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL · T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL · T-BE n/a · next=/agent-tl-mobile
- TZ=get_only · XCO=get_only · SHARE=tenant_keep · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-CUC-TAI-SAN-TRA-CUU-DETAIL · dual sheet PH-10 · live GET `{id}` · hide-null · pinMap · cấm CRUD/list/export/embed |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=cuc-tai-san-tra-cuu-detail taskId=task_38299536 -->
