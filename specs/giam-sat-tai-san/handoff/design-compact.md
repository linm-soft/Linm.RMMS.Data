# Handoff compact — design

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:05:00.000Z
taskId: task_1308c045

## Decisions
- changeScope: new_page (hub dash RO · total + typeRow · **cấm** CRUD/FilterBar/export/map-on-slug)
- formPattern: N/A (hub · no submit)
- design_confirm: approve (autoApprove ON)
- real_view_parity: v1 · GSTS-00…07 · `#sc-supervise-asset-dash`
- kit_missing_confirm: N/A (kit dual sẵn)
- mfe / be: native dual · GET gis/summary-by-type · BE Linm.RMMS.WebService Gis · **cấm ERP.*** · **cấm** invent path · **cấm** mfeStdUrl
- LABEL-01: client assetTypeLabel/icon · **cấm** invent label API
- sibling: typeRow → tai-san-danh-sach?type= · segMap → ban-do (cite done) · guest → dang-nhap · back → giam-sat
- peer: ≠ AssetHub tai-san · ≠ cuc-tai-san · hash skip GAP-DES-DEMO-RESCAN-01
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin tài sản | NavTitle | LOOKUP |
| navBack | Giám sát | BackButton | → giam-sat |
| guest*/Login | Đăng nhập… | Empty+CTA | → dang-nhap · no GET |
| segList/Map | Danh sách / Bản đồ | Segment | map → ban-do |
| totalLabel/Count | Tổng số | Text | Live totalCount/sum |
| typeRow* | loại · count | ListRow/RichCard | → list?type= |
| empty*/err*/Retry | empty · lỗi | Empty/Error | cấm fake |

## Screens / zones (ids only)
- DES-MOB-GSTS `#sc-supervise-asset-dash` · GSTS-01…07 · guestGate
- formPattern=N/A · tabs:none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html#sc-supervise-asset-dash`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html#sc-supervise-asset-dash`
- peerStdUrl= —
- Frame: iOS 390×844 · Android 412×915

## API / tasks (ids only)
- GET gis/summary-by-type
- ux-analy §1–§9 done · html-to-native-map done
- OUT: invent path · ERP · mfeStdUrl · CRUD · FilterBar/export · gộp AssetHub · fake counts · road-assets summary primary
- next: /agent-sa-mobile · Step 4b N/A · e2e queued QA
- devSlash: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/html-to-native-map.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md
