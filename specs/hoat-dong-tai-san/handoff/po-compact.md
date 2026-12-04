# Handoff compact — po

schemaVersion: 1
feature: hoat-dong-tai-san
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:09:05.000Z
contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · URL-MAP `/hoat-dong/tai-san` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- DoD: auth + LOOKUP title + 6 placeholder tiles + search CTA nav · dual AC
- open questions: none
- real-data §A/B: PASS (static LOOKUP · api none)
- GAP-LAY-HUB-7: không row trên `hoat-dong` root
- peer: cuc-tai-san done (cite · không overwrite)
- sibling pending_confirm: hoat-dong-tai-san-tra-cuu (cấm auto start)
- toolbar/export/filter: none
- autoApprove: ON → Design

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| tileRoad..Other | 6 loại TS | HubTile display | placeholder · không to · order road→other |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → hoat-dong-tai-san-tra-cuu |
| focusScroll | ?focus= | Scroll | chrome |
| guestGate | (auth) | Navigate | next=path+search |
| navBack | (chrome) | BackButton | → hoat-dong |

## Screens / zones (ids only)
- `#sc-hoat-dong-tai-san` · `LAY-ASSET` · `PH-HUB`
- tabs: none · filter: none · toolbar: none · export: none
- action: 1 = hub owner · CTA enqueue sibling pending_confirm

## Device AC (ids)
- AC-AUTH-01 · AC-OPEN-01 · AC-TILE-01/02 · AC-CTA-01 · AC-FOCUS-01 · AC-BACK-01 · AC-OFF-01 · AC-OUT-01 · AC-PEER-01 · AC-HUB7-01

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: hoat-dong-tai-san-tra-cuu = pending_confirm
- OUT: invent tile routes · gộp `/tai-san` · overwrite cuc-tai-san · hub API

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-action-tree.md
- data_analy compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md
