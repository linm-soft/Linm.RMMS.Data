# Handoff compact — sa

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:10:00.000Z
taskId: task_5cc64b68
priorTaskId: task_1308c045
autoApprove: ON
solution_confirm: approve
formPattern: N/A (hub · FormMode none)
changeScope: new_page

## Decisions
- changeScope: new_page · hub RO dash · cấm CRUD/FilterBar/export/map-on-slug/POST/fake
- mfe / be: BY-URL `/giam-sat/tai-san` SuperviseAssetDashPage · BE Gis · BFF `GET gis/summary-by-type` proxy · **cấm** invent path · **cấm ERP.*** · **cấm** mfeStdUrl
- peer: ≠ AssetHub `tai-san` · ≠ `cuc-tai-san` · **cấm** primary `asset/road-assets/summary-by-type`
- LABEL-01: client assetTypeLabel/icon · **cấm** invent label API
- FormMode↔API: hub View → GET gis/summary-by-type · Create/Edit n/a
- entity/migration: none · Step 4b N/A
- TZ/XCO/SHARE: tz_na · xco_na · share_na
- Offline: no queue · hub mở · fail→Error+Retry · guest static
- GPS/Camera/Push: n/a
- sibling nav: typeRow→tai-san-danh-sach?type= · segMap→ban-do · guest→dang-nhap · back→giam-sat (cite done)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin tài sản | NavTitle | LOOKUP |
| navBack | Giám sát | BackButton | → giam-sat |
| guest*/Login | Đăng nhập… | Empty+CTA | → dang-nhap · no GET |
| segList/Map | Danh sách / Bản đồ | Segment | map → ban-do |
| totalLabel/Count | Tổng số | Text | Live totalCount/sum |
| typeRow* | loại · count | ListRow/RichCard | → list?type= · LABEL-01 |
| empty*/err*/Retry | empty · lỗi | Empty/Error | cấm fake |

## Screens / zones (ids only)
- DES-MOB-GSTS `#sc-supervise-asset-dash` · GSTS-00…07 · guestGate
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html#sc-supervise-asset-dash`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html#sc-supervise-asset-dash`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=hub View only · demo=N/A
- Frame: iOS 390×844 · Android 412×915
- devSlash=`/agent-dev-ios` + `/agent-dev-android`

## API / tasks (ids only)
- FormMode↔API: hub→GET gis/summary-by-type (+ optional zoneOrgCode omit P1) · CRUD n/a
- OUT: invent path · ERP · mfeStdUrl · CRUD · FilterBar/export · AssetHub gộp · road-assets summary primary · fake · label API
- T-*: T-IOS-GIAM-SAT-TAI-SAN · T-AND-GIAM-SAT-TAI-SAN · T-BE n/a · next=/agent-tl-mobile
- TZ=tz_na · XCO=xco_na · SHARE=share_na · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tai-san-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-GIAM-SAT-TAI-SAN · hub GSTS · GET · LABEL-01 · nav siblings · cấm invent/ERP/fake |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=giam-sat-tai-san taskId=task_5cc64b68 -->
