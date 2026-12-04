# Handoff compact — team_lead

schemaVersion: 1
feature: tai-san-ket-cau
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:20:00.000Z
taskId: task_8394e614
contentHash: sha256:tsk8394e614+assetTypes+ak03-06+hubTypeGrid+route_a
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (hub type-grid Live · **cấm** typed CRUD · **cấm** Kind B/export/FAB)
- formPattern: N/A (hub · no submit)
- route_confirm: route_a · `/tai-san/ket-cau` alias `/asset/kcht` · `#sc-tai-san-ket-cau` · hub tai-san tileKcht → push · Back hub
- Pattern: search AK-03 client fold · grid AK-04 · tile AK-06 → list?type= · pageSize=200
- mfe / be: native dual · GET `integration/asset-types` · BFF AssetTypesMobileController · DOMAIN Integration · Step 4b N/A · **cấm ERP.*** · **cấm** invent asset/kcht · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-BFF/T-KIT: **n/a**
- live: `#sc-tai-san-ket-cau` **GAP** · AssetKchtDashboard `#sc-asset-kcht` hang-muc **≠** pack · hub tileKcht toast → wire
- peer: cite tai-san-danh-sach done · tai-san hub · **cấm** gộp hang-muc · **cấm** overwrite hub
- T-IOS-TAI-SAN-KET-CAU + T-AND-TAI-SAN-KET-CAU = pending · next `/agent-dev-ios` → `/agent-dev-android`
- next: Dev · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết cấu hạ tầng | Text | LOOKUP |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AK-03 | Tìm loại… | SearchText | client fold |
| grid AK-04 / tile AK-06 | loại KCHT | HubTile+pict | Live · list?type= |
| empty/error/retry | … | Empty+Button | toast cấm alert |

## Screens / zones (ids only)
- DES-MOB-TSKC `#sc-tai-san-ket-cau` · AK-03…AK-06 · akGuestGate · akLoading
- tabs: none · Pattern=Hub type-grid · FormMode=none
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/ios/index.html#sc-tai-san-ket-cau
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/android/index.html#sc-tai-san-ket-cau
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: Hub→GET integration/asset-types?page=1&pageSize=200 · CRUD n/a
- T-IOS-TAI-SAN-KET-CAU: pending · `/agent-dev-ios`
- T-AND-TAI-SAN-KET-CAU: pending · `/agent-dev-android`
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-KET-CAU: pending · `/agent-qa-mobile`
- deps: T-IOS → T-AND → T-QA
- OUT: invent asset/kcht · CRUD · Kind B · ERP · mfeStdUrl · demoItems · hardcode 32/36 · e2e@TL · gộp hang-muc

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/task/tai-san-ket-cau.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/task/route_confirm.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/STATUS.md

<!-- compact schemaVersion=1 role=team_lead feature=tai-san-ket-cau taskId=task_8394e614 -->
