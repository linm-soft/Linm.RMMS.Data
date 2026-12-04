# Handoff compact — dev

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:45:00.000Z
taskId: task_6bf3a0e6
priorTaskId: task_3a9c189a
autoApprove: ON
changeScope: new_page
formPattern: N/A (hub · FormMode View only)
route_confirm: route_a

## Decisions
- changeScope: new_page · hub dash RO · GET gis/summary-by-type · cấm CRUD/FilterBar/export/map-on-slug/POST/fake
- route_a: `/giam-sat/tai-san` → `#sc-supervise-asset-dash` · back→giam-sat · TrangChu tile assetDash wired
- LABEL-01: client live catalog + AssetDtoMapper + GisAssetIconCode · cấm invent label API
- peer: ≠ AssetHub tai-san · ≠ cuc-tai-san · cấm primary road-assets/summary-by-type
- T-BE/BFF/MIG: n/a · Step4b N/A · BFF proxy catch-all live
- sibling cite: typeRow→tai-san-danh-sach?type= · segMap→ban-do · guest→dang-nhap
- VERIFY: iOS xcodegen+iPhone17Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- mfeStdUrl: — (native · cấm)
- open questions: none · e2e queued QA only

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
- peerStdUrl= — · Frame iOS 390×844 · Android 412×915
- FormMode=hub View · demo=N/A · mfeStdUrl=—

## API / tasks (ids only)
- GET gis/summary-by-type · BFF mobile-bff/api/v1 · BE Gis · cấm invent/ERP
- T-IOS-GIAM-SAT-TAI-SAN **done** · T-AND-GIAM-SAT-TAI-SAN **done** · T-BE/BFF/MIG=n/a · T-QA queued
- debt: none
- OUT: invent path · ERP · mfeStdUrl · CRUD · FilterBar/export · AssetHub gộp · fake · label API · Step4b · e2e ở Dev
- next: `/agent-qa-mobile` · e2e-qa-mobile only

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement/ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/implement/ios.md
- implement/android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| QA | `/agent-qa-mobile` · e2e-qa-mobile · dual PNG · **cấm** Dev chạy e2e |
| Review | After QA |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · e2e ở Dev · start role khác (GAP-PKT-ROLE-01)

<!-- compact schemaVersion=1 role=dev feature=giam-sat-tai-san taskId=task_6bf3a0e6 -->
