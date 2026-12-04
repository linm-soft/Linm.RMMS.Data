# Handoff compact — po

schemaVersion: 1
feature: tai-san-ket-cau
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:10:00.000Z
taskId: task_1af5dc01

## Decisions
- changeScope: new_page (hub type-grid · **cấm** typed CRUD · **cấm** Kind B FilterBar/export)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/tai-san/ket-cau` → AssetKchtPage parity · BFF GET integration/asset-types · BE Integration · **cấm ERP.*** · **cấm** invent asset/kcht
- CTA/nav: back → tai-san · guest → trang-chu · tile → tai-san-danh-sach?type= (**done**)
- peer: cite web-rmms-asset-kcht · **cấm** overwrite · **≠** asset-kcht-dashboard
- DoD: auth + GET types + search client + grid + empty/error/retry+toast + tap list
- open questions: none
- analy: hash skip · prior contentHash ok · **cấm** rescan

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết cấu hạ tầng | Text | LOOKUP |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu |
| search AK-03 | Tìm loại… | SearchText | client fold |
| grid AK-04 / tile AK-06 | loại KCHT | HubTile | Live + pict |
| empty/error/retry | … | Empty+Button | toast cấm alert |

## Screens / zones (ids only)
- AK-03…AK-06 · akGuestGate · akLoading · `#sc-tai-san-ket-cau`
- AC-01…AC-09 Device dual · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/tai-san/ket-cau` · alias `/asset/kcht`
- tabs: none

## API / tasks (ids only)
- GET integration/asset-types?page=1&pageSize=200
- OUT: invent asset/kcht · ERP · mfeStdUrl · CRUD · hardcode 32/36 · export
- sibling: tai-san-danh-sach=done · tai-san=parent · trang-chu=reuse
- T-*: Design next · Step 4b N/A

## Action-tree
- owner: tai-san-ket-cau (hub)
- cite done: tai-san-danh-sach · tai-san · trang-chu
- chrome: search/loading/guest/retry — cấm enqueue

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/STATUS.md
