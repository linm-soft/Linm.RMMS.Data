# Handoff compact — data_analy

schemaVersion: 1
feature: tai-san-ket-cau
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:01:00.000Z
taskId: task_6a952e6b

## Decisions
- changeScope: new_page (hub type-grid Live · **cấm** typed CRUD · **cấm** Kind B FilterBar/export)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/tai-san/ket-cau` → AssetKchtPage · BFF GET integration/asset-types · BE Linm.RMMS.WebService Integration · **cấm ERP.*** · **cấm** invent asset/kcht
- CTA/nav: back → tai-san · guest → trang-chu · tile → tai-san-danh-sach?type= (**done**)
- peer: cite web-rmms-asset-kcht · **cấm** overwrite · **≠** asset-kcht-dashboard hang-muc
- open questions: none (GAP-F-KCHT-01 resolved · CTX seeded this turn)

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
- AK-03…AK-06 · akGuestGate · akLoading · `#sc-tai-san-ket-cau` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/tai-san/ket-cau` · alias `/asset/kcht`

## API / tasks (ids only)
- GET integration/asset-types?page=1&pageSize=200
- OUT: invent asset/kcht · ERP · mfeStdUrl · CRUD asset-types · hardcode 32/36
- sibling: tai-san-danh-sach=done (cite) · tai-san=parent · trang-chu=reuse
- T-*: (PO/TL next) · Step 4b N/A

## real-data
- §A/B: yes · §D map: none · §E: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ket-cau-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-ket-cau.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/STATUS.md
