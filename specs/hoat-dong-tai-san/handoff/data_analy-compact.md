# Handoff compact — data_analy

schemaVersion: 1
feature: hoat-dong-tai-san
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:06:10.000Z
contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · URL-MAP `/hoat-dong/tai-san` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + 6 placeholder tiles + search CTA nav · auth required)
- GAP-LAY-HUB-7: không row trên `hoat-dong` root · owner riêng
- peer: cuc-tai-san done (cite · không overwrite)
- sibling pending_confirm: hoat-dong-tai-san-tra-cuu
- toolbar/export/filter: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| tileRoad..Other | 6 loại TS | HubTile display | placeholder · không to |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → hoat-dong-tai-san-tra-cuu |
| focusScroll | ?focus= | Scroll | chrome |
| guestGate | (auth) | Navigate | next=path+search |

## Screens / zones (ids only)
- `#sc-hoat-dong-tai-san` · `LAY-ASSET` · `PH-HUB`
- tabs: none · filter: none · toolbar: none · export: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: hoat-dong-tai-san-tra-cuu = pending_confirm (cấm auto start)
- OUT: invent tile routes · gộp `/tai-san` AssetHub · overwrite cuc-tai-san

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong-tai-san.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md
