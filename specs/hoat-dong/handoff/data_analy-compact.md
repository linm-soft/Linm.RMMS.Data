# Handoff compact — data_analy

schemaVersion: 1
feature: hoat-dong
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:38:00.000Z
contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · URL-MAP `/hoat-dong` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + hero + 6 HubRow nav · auth required)
- GAP-LAY-HUB-7: không row tài sản trên root
- siblings pending_confirm: hoat-dong-ke-hoach · hoat-dong-tuan · hoat-dong-nghiem-thu · hoat-dong-thien-tai · hoat-dong-atgt · hoat-dong-bao-cao
- toolbar/export/filter: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động quản lý, bảo trì đường bộ | Text | LOOKUP rootLine1/2 |
| heroPhoto | (ảnh) | ImageHero | bg-home-hq · decorative |
| rowPlan | Kế hoạch bảo trì | HubRow | → hoat-dong-ke-hoach · cal |
| rowPatrol | Tuần đường / Tuần kiểm | HubRow | → hoat-dong-tuan · tools |
| rowAccept | Nghiệm thu, thanh toán | HubRow | → hoat-dong-nghiem-thu |
| rowStorm | Phòng chống thiên tai | HubRow | → hoat-dong-thien-tai |
| rowSafety | An toàn giao thông | HubRow | → hoat-dong-atgt |
| rowReport | Báo cáo, thống kê | HubRow | → hoat-dong-bao-cao |
| guestGate | (auth) | Navigate | next=/cuc/dbvn |

## Screens / zones (ids only)
- `#sc-hoat-dong` · `LAY-HUB`
- tabs: none · filter: none · toolbar: none · export: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: 6 sibling hubs = pending_confirm (cấm auto start)
- OUT: hoat-dong-tai-san không enqueue từ root HUB

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/STATUS.md
