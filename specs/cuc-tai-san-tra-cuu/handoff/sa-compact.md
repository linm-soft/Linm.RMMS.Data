# Handoff compact — sa

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:10:00.000Z
taskId: task_c21ab350
priorTaskId: task_48f9f8f4
contentHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
bffContentHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
realDataHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
autoApprove: ON
solution_confirm: approve
formPattern: N/A (list RO · FormMode none)
changeScope: new_page

## Decisions
- changeScope: new_page · list RO · **cấm** typed CRUD / invent path / ERP / Kind B / mfeStdUrl
- mfe / be: BY-URL `/cuc/tai-san/tra-cuu` · BE Asset · BFF `RoadAssetsMobileController` · GET `asset/road-assets`
- FormMode↔API: List View → GET search/page/pageSize=20 · Create/Edit n/a
- entity/migration: none · reuse Asset · Step 4b N/A
- TZ/XCO/SHARE: tz_na · xco_na · share_na
- Offline: error+retry · **cấm** demoItems / fake 200 · GPS n/a
- dual chrome: PH-01..05 · iOS+Android same zones
- open questions: none
- siblings pending_confirm: cuc-tai-san-tra-cuu-detail · hoat-dong-tai-san-tra-cuu

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | PH-01 · LOOKUP |
| navBack | Quay lại | BackButton | → cuc-tai-san |
| search | Tìm mã / loại / tuyến | SearchText | PH-02 · GET search |
| searchBtn | Tìm | Button | submit page=1 |
| items[].code/name/type/route | … | Text/Chip | GET · assetTypeLabel · shownRouteName |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-04 |
| pager | Trang {page}/{total} | Pagination | PH-05 · pageSize=20 |

## Screens / zones (ids only)
- DES-MOB-ASSET-SEARCH-LIST `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · data-testid=cuc-tai-san-tra-cuu
- reviewUrlIos=`…/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu`
- reviewUrlAndroid=`…/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=List RO only · demo=N/A
- devSlash=`/agent-dev-ios` + `/agent-dev-android`

## API / tasks (ids only)
- FormMode↔API: List→GET `asset/road-assets` (?search&page&pageSize=20) · CRUD n/a
- OUT: invent path · Kind B · export · GET `{id}` on list · summary · ERP
- T-*: T-IOS-CUC-TAI-SAN-TRA-CUU · T-AND-CUC-TAI-SAN-TRA-CUU · T-BE n/a · next=/agent-tl-mobile
- TZ=tz_na · XCO=xco_na · SHARE=share_na · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-CUC-TAI-SAN-TRA-CUU · dual list PH-01..05 · live GET · cấm Kind B/CRUD/`{id}` |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=cuc-tai-san-tra-cuu taskId=task_c21ab350 -->
