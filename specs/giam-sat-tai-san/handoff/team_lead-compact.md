# Handoff compact — team_lead

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:15:00.000Z
taskId: task_3a9c189a
priorTaskId: task_5cc64b68
autoApprove: ON
changeScope: new_page
formPattern: N/A (hub · FormMode View only)
route_confirm: route_a

## Decisions
- changeScope: new_page · hub dash RO · GET gis/summary-by-type · cấm CRUD/FilterBar/export/map-on-slug/POST/fake
- route_a: `/giam-sat/tai-san` → `#sc-supervise-asset-dash` DES-MOB-GSTS · back→giam-sat
- LABEL-01: client assetTypeLabel/icon · cấm invent label API
- peer: ≠ AssetHub tai-san · ≠ cuc-tai-san · cấm primary road-assets/summary-by-type
- T-BE/BFF/MIG: n/a · Step4b N/A · kit_skip yes
- sibling cite done: typeRow→tai-san-danh-sach?type= · segMap→ban-do · guest→dang-nhap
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
- peerStdUrl= — · Frame iOS 390×844 · Android 412×915
- FormMode=hub View · demo=N/A

## API / tasks (ids only)
- GET gis/summary-by-type · BFF mobile-bff/api/v1 · BE Gis · cấm invent/ERP
- T-IOS-GIAM-SAT-TAI-SAN · T-AND-GIAM-SAT-TAI-SAN · T-BE/BFF/MIG=n/a · T-QA queued
- deps: T-IOS → T-AND → T-QA · serial Dev iOS first
- OUT: invent path · ERP · mfeStdUrl · CRUD · FilterBar/export · AssetHub gộp · fake · label API · Step4b
- next: `/agent-dev-ios` then `/agent-dev-android` · e2e chỉ `/agent-qa*`

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/task/giam-sat-tai-san.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/task/route_confirm.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Dev iOS | T-IOS-GIAM-SAT-TAI-SAN · hub GSTS · GET · LABEL-01 · nav · implement/ios.md |
| Dev Android | T-AND-GIAM-SAT-TAI-SAN after iOS · dual parity · implement/android.md |
| QA | After Dev · e2e-qa-mobile · cấm TL/Dev chạy e2e |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở TL · Write native code · start role khác (GAP-PKT-ROLE-01)

<!-- compact schemaVersion=1 role=team_lead feature=giam-sat-tai-san taskId=task_3a9c189a -->
