# Handoff compact — team_lead

schemaVersion: 1
feature: tai-san-dieu-chinh
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:00:00.000Z
taskId: task_3d3c6759
contentHash: sha256:tsdc-ch-20261119a
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (align live AssetAdjust → pack · list+soft DELETE · Sửa→peer · **cấm** typed CRUD/PUT)
- formPattern: N/A (list + confirm modal · Leave dirty N/A)
- route_confirm: route_a · `/tai-san/dieu-chinh` alias `/asset/adjust` · `#sc-tai-san-dieu-chinh` · hub tai-san tileAdjust → push · Back hub
- Pattern: search AA-03 debounce 320ms · pager pageSize=50 · AA-08 soft DELETE · **cấm** Kind B / export / FAB
- mfe / be: native dual · GET+DELETE `asset/road-assets` · BFF RoadAssetsMobileController · DOMAIN Asset · Step 4b N/A · **cấm ERP.*** · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-BFF/T-KIT: **n/a**
- live: AssetAdjust **PARTIAL** · thiếu pager UI · zone pack · guest · retry · debounce 350→320 · Sửa retarget tai-san-danh-sach?id= · hub tai-san tileAdjust toast → wire
- peer: cite AssetAdjust · tai-san-danh-sach · tai-san hub · **cấm** gộp collect/AI · **cấm** overwrite hub
- T-IOS-TAI-SAN-DIEU-CHINH + T-AND-TAI-SAN-DIEU-CHINH = pending · next `/agent-dev-ios` → `/agent-dev-android`
- next: Dev · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | debounce → GET |
| list/row AA-04 | code/type/route | List/ListRow | size 50 |
| btnEdit AA-07 | Sửa | Button | → tai-san-danh-sach?id= |
| btnRemove AA-06 | Bớt | Button | open AA-08 |
| empty/error/retry AA-05 | … | Empty/Text/Button | cấm demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| mdConfirm AA-08 | Bớt | Modal+Button | DELETE soft · toast |

## Screens / zones (ids only)
- DES-MOB-ASSET-ADJUST `#sc-tai-san-dieu-chinh` · AA-03…AA-08 · data-testid=tai-san-dieu-chinh · alias `#sc-asset-adjust` OK
- tabs: none · Pattern=List(+soft-delete modal) · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: List→GET asset/road-assets · SoftDel→DELETE /{id} · CRUD n/a
- T-IOS-TAI-SAN-DIEU-CHINH: pending · `/agent-dev-ios`
- T-AND-TAI-SAN-DIEU-CHINH: pending · `/agent-dev-android`
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-DIEU-CHINH: pending · `/agent-qa-mobile`
- deps: T-IOS → T-AND → T-QA
- OUT: invent path · PUT · Kind B · ERP · mfeStdUrl · demoItems · e2e@TL · hard delete · gộp collect/AI

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/task/tai-san-dieu-chinh.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/task/route_confirm.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/STATUS.md

<!-- compact schemaVersion=1 role=team_lead feature=tai-san-dieu-chinh taskId=task_3d3c6759 -->
