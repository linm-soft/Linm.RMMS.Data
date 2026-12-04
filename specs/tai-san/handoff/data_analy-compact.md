# Handoff compact — data_analy

schemaVersion: 1
feature: tai-san
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:03:13.000Z
taskId: task_75549978

## Decisions
- changeScope: new_page (hub · wallet Live + tiles · **cấm** typed CRUD · **cấm** FilterBar/export)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/tai-san` → WebRmmsAssetHub AssetHubPage · BFF 3 GET proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent asset-hub ctrl
- CTA/nav: 5 tiles → tai-san-* siblings · rowGis → ban-do (**done**) · AH-07 → hitl/ai
- peer: cite asset-hub · **cấm** overwrite · **≠** cuc-tai-san Activity
- open questions: GAP-F-TS-01/02 wallet title/count parity web (no invent org API)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tài sản | Text | LOOKUP |
| navBack | Trang chủ | BackButton | trang-chu |
| btnReload | Làm mới | IconButton | re-GET 3 |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu |
| wallet.* | Hồ sơ / route / count | Wallet | AH-02..04 Live |
| tileKcht..Adjust | 5 tiles | HubTile | sibling nav |
| rowGis | Xem bản đồ | ListRow | ban-do done |
| pending* | Draft + CTA | ListRow/Button | AH-07 |
| toast.* | load/cand err | Toast | cấm alert |

## Screens / zones (ids only)
- AH-02…AH-07 · `#sc-tai-san` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/tai-san` · alias `/asset`

## API / tasks (ids only)
- GET integration/road-routes/search · GET integration/asset-types · GET ai-vision/asset-candidates?status=Draft
- OUT: invent asset-hub · ERP · mfeStdUrl · CRUD road-assets trên hub · gộp cuc-tai-san
- sibling enqueue: ket-cau/danh-sach/thu-thap/ai/dieu-chinh/ai-hitl=pending_confirm · ban-do=done
- T-*: (PO/TL next) · Step 4b N/A

## real-data
- §A/B: yes · §D map: none · §E: none

## UNCLEAR
- GAP-F-TS-01 walletTitle first route row
- GAP-F-TS-02 walletSub Live totalCount vs demo «32»

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
