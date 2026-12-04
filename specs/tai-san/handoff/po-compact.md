# Handoff compact — po

schemaVersion: 1
feature: tai-san
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:07:30.000Z
taskId: task_9fa7e897

## Decisions
- changeScope: new_page (hub · wallet Live + 5 tiles + rowGis + AH-07 · **cấm** typed CRUD/FilterBar/export)
- formPattern: N/A (hub · no submit · Leave dirty N/A)
- Grid AC / Report AC: N/A (hub)
- mfe / be: native dual · BFF 3 GET proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent asset-hub ctrl · **cấm** mfeStdUrl
- GAP-F-TS-01: walletTitle = first road-routes/search row · empty/fail `—`
- GAP-F-TS-02: walletSub = Live asset-types totalCount · **cấm** hardcode «32»
- sibling tap: toast VN label (pending_confirm) · rowGis **nav** ban-do done · **cấm** GAP-MOB-ACT-06 start
- peer: cite asset-hub · **≠** cuc-tai-san · **cấm** overwrite
- open questions: none (UNCLEAR none · hash skip · GAP-PO-DEMO-RESCAN-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tài sản | Text | LOOKUP |
| navBack | Trang chủ | BackButton | → trang-chu |
| btnReload | Làm mới | IconButton | re-GET 3 |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| wallet.* | Hồ sơ / route / count | Wallet | AH-02..04 Live |
| tileKcht..Adjust | 5 tiles | HubTile | toast đến khi sibling ship |
| rowGis | Xem bản đồ | ListRow | → ban-do done |
| pending* | Draft + CTA | ListRow/Button | AH-07 ẩn khi 0 |
| toast.* | load/cand err | Toast | cấm alert |

controlHint cite: `specs/_data-analy/tai-san-control-hint.md`

## Screens / zones (ids only)
- Hub: `#sc-tai-san` · AH-02…AH-07
- Pattern: Hub scroll · FormMode none · tabs: none
- reviewUrl= (Design sau · dual file:// prototype)
- peerStdUrl= — (**cấm** mfeStdUrl)
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san` · alias `/asset`

## API / tasks (ids only)
- In-slug: GET integration/road-routes/search · GET integration/asset-types · GET ai-vision/asset-candidates?status=Draft
- real-data §A/B: PASS · map: none · progress: none
- Device AC: offline hub mở · GPS N/A · leave N/A · cấm native alert · guest gate
- OUT: invent asset-hub · ERP · mfeStdUrl · CRUD road-assets trên hub · gộp cuc-tai-san
- sibling: ket-cau/danh-sach/thu-thap/ai/dieu-chinh/ai-hitl=pending_confirm · ban-do=done
- devSlash: /agent-dev-ios + /agent-dev-android
- Next: /agent-design-mobile
- Step 4b: N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
