# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-mang-luoi-detail
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T17:34:00.000Z
taskId: task_7ecbbe69
autoApprove: ON
e2eQa: ON
changeScope: new_page
contentHash: sha256:cuc-mang-luoi-detail-tl-task-20261118
formPattern: N/A
route_confirm: route_a
featureKind: sheet-detail-ro

## Decisions
- changeScope: new_page (native dual) · packKind **sheet** · RO `#sc-cuc-mang-luoi-detail` · web NetDetailPage live
- formPattern: N/A · Leave=N/A · Grid/Report=N/A · **cấm** write/Edit/Save
- route_a: list `#sc-cuc-mang-luoi` row → push detail + id (`netDetail`) · Back → list · tabs:none · shell Tab giữ · **cấm** mfeStdUrl
- ios/android_repo: reuse dual · scaffold **không** `/mobile-app-architecture`
- kit_missing_confirm: N/A · T-KIT **n/a** · cite `ui/html-to-native-map.md` · LinmTokens 13/≥16
- T-BE-*/T-BFF: **n/a** / **reuse** · API-01 GET live · migration=none · Step 4b N/A · **cấm ERP.***
- parent list sibling `cuc-mang-luoi` blocked @ analy — Dev ship screen+router · entry hook when list ships · **cấm** reimplement list
- autoApprove ON · e2eQa ON queued `/agent-qa*` only
- open questions: none
- chain: không (roleOnly=team_lead · GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết tuyến / Mạng lưới | TopBar / Back | pop list |
| code/name/routeKind/roadClass | Mã/Tên/Loại/Cấp | DetailField RO | empty→— |
| parent / notes | Tuyến cha / Ghi chú | DetailField RO | conditional |
| emptyMiss / btnRetry / toast / loading | miss / Thử lại / err / Đang tải… | EmptyChrome / Button / Toast / Progress | 404/null/catch |

## Screens / zones (ids only)
- DES-MOB-CUC-NET-DETAIL · `#sc-cuc-mang-luoi-detail` · PH-10 · NAV·FIELDS·EMPTY·LOADING
- parent `#sc-cuc-mang-luoi` · tabs: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/ios/index.html#sc-cuc-mang-luoi-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/android/index.html#sc-cuc-mang-luoi-detail`
- peerStdUrl= —

## API / tasks (ids only)
- FormMode↔API: View RO ↔ **API-01** GET `integration/road-routes/{id}` · Retry=same · OUT write/list/export
- **T-IOS-CUC-NET-DETAIL** · deps SA+Design+route_a · **devSlash** `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui`
- **T-AND-CUC-NET-DETAIL** · deps SA+Design+route_a · **devSlash** `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose`
- T-BE-API / T-BE-MIG / T-KIT: **n/a** · T-BFF-01: **reuse**
- T-QA-CUC-MANG-LUOI-DETAIL · T-QA-TAB-01 (cite) · serial Dev iOS→Android

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/task/cuc-mang-luoi-detail.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/STATUS.md

## Next
| Role | Need |
|------|------|
| Dev | `/agent-dev-ios` · T-IOS-CUC-NET-DETAIL → `/agent-dev-android` · T-AND |
| QA | e2e queued `/agent-qa-mobile` |

## Cấm (compact)
ERP.* · invent API · fork DTO · write/enqueue · Step 4b/migration/e2e/build/start:std ở TL · Write native · mfeStdUrl · start sibling list · gộp iOS+Android 1 id
