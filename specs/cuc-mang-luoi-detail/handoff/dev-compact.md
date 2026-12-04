# Handoff compact — dev

schemaVersion: 1
feature: cuc-mang-luoi-detail
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T17:44:57.000Z
taskId: task_e4cbed69
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: N/A
route_confirm: route_a
mfeStdUrl: —

## Decisions
- Dual native sheet RO `#sc-cuc-mang-luoi-detail` · GET by id only · **cấm** write/mfeStdUrl
- API-01 reuse live · Step 4b **N/A** · BFF **reuse** · **cấm ERP.***
- build: iOS xcodegen+Pro Max **PASS** · Android assembleDebug **PASS** · BFF `dotnet build` **PASS**
- Entry hook: iOS `openCucMangLuoiDetail(id)` · Android `cuc-mang-luoi-detail/{id}` — list sibling later
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết tuyến / Mạng lưới | LinmTopBar | iOS text+chevron · Android icon |
| code/name/routeKind/roadClass | Mã/Tên/Loại/Cấp | DetailField RO 13/≥16 | empty→— |
| parent / notes | Tuyến cha / Ghi chú | DetailField | conditional |
| emptyMiss / btnRetry / toast / loading | miss / Thử lại / err / load | EmptyChrome / Secondary / Toast / Busy | 404/null/catch |

## Screens / zones (ids only)
- DES-MOB-CUC-NET-DETAIL · `#sc-cuc-mang-luoi-detail` · NAV·FIELDS·EMPTY·LOADING · tabs:none
- reviewUrlIos/Android: dual proto `#sc-cuc-mang-luoi-detail`
- peerStdUrl= — · mfeStdUrl= —

## API / tasks (ids only)
- FormMode↔API: View RO ↔ API-01 GET `integration/road-routes/{id}` · Retry=same
- T-IOS-CUC-NET-DETAIL · **done** · T-AND-CUC-NET-DETAIL · **done**
- T-BE-* n/a · T-BFF-01 reuse
- debt: parent list entry wire · kit LinmDetailField local helper

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/STATUS.md

## Next
| Role | Need |
|------|------|
| QA | `/agent-qa-mobile` · e2eQa ON · **cấm** start:std |
