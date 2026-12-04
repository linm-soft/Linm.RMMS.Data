# Handoff compact — sa

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T04:00:00.000Z
taskId: task_887d50e1
priorTaskId: task_ea4e7af0
contentHash: sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3
bffContentHash: sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3
realDataHash: sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3
autoApprove: ON
solution_confirm: approve
formPattern: N/A (list RO · FormMode none)
changeScope: new_page

## Decisions
- changeScope: new_page · list RO · **cấm** typed CRUD / invent path / ERP / Kind B / mfeStdUrl
- mfe / be: BY-URL `/cuc/nghiem-thu/danh-sach` · BE Patrol · BFF catch-all · GET `patrol/nghiem-thu`
- FormMode↔API: List View → GET search/page/pageSize=20 · Create/Edit n/a
- entity/migration: none · reuse `rmms_nghiem_thu` · Step 4b N/A
- TZ/XCO/SHARE: tz_na · xco_na · share_na
- Offline: error+retry · **cấm** demoItems / fake 200 · GPS n/a
- dual chrome: PH-01..05 · iOS+Android same zones
- twin: hoat-dong-nghiem-thu-danh-sach = shared_action · **cấm** fork
- open questions: none
- siblings pending_confirm: cuc-nghiem-thu-danh-sach-detail · hoat-dong-nghiem-thu-danh-sach

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nghiệm thu | Text | PH-01 · LOOKUP accept.title |
| navBack | Quay lại | BackButton | → cuc-nghiem-thu |
| search | Tìm mã / tuyến / kết quả | SearchText | PH-02 · GET search |
| searchBtn | Tìm | Button | submit page=1 |
| items[].code/route/status/result/km | … | Text/Chip | GET · ẩn empty · chainage |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-04 |
| pager | Trang {page}/{total} | Pagination | PH-05 · pageSize=20 |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-LIST `#sc-cuc-nghiem-thu-danh-sach` · PH-01..05 · data-testid=cuc-nghiem-thu-danh-sach
- reviewUrlIos=`…/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach`
- reviewUrlAndroid=`…/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=List RO only · demo=N/A
- devSlash=`/agent-dev-ios` + `/agent-dev-android`

## API / tasks (ids only)
- FormMode↔API: List→GET `patrol/nghiem-thu` (?search&page&pageSize=20) · CRUD n/a
- OUT: invent path · Kind B · export · GET `{id}` on list · init-data · files · ERP · NT BFF controller
- T-*: T-IOS-CUC-NGHIEM-THU-DANH-SACH · T-AND-CUC-NGHIEM-THU-DANH-SACH · T-BE n/a · next=/agent-tl-mobile
- TZ=tz_na · XCO=xco_na · SHARE=share_na · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-CUC-NGHIEM-THU-DANH-SACH · dual list PH-01..05 · live GET · cấm Kind B/CRUD/`{id}` |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=cuc-nghiem-thu-danh-sach taskId=task_887d50e1 -->
