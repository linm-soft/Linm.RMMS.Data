# Handoff compact — po

schemaVersion: 1
feature: hoat-dong
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:45:00.000Z
contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- Pattern: Hub · Screens: `#sc-hoat-dong` / `LAY-HUB` only
- Grid AC: N/A · Report AC: N/A
- Leave dirty: N/A
- mfe / be: native · URL-MAP `/hoat-dong` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- controlHint cite: specs/_data-analy/hoat-dong-control-hint.md
- open questions: none
- autoApprove: ON · hashSkip: yes (GAP-PO-DEMO-RESCAN-01)
- siblings pending_confirm: hoat-dong-ke-hoach · hoat-dong-tuan · hoat-dong-nghiem-thu · hoat-dong-thien-tai · hoat-dong-atgt · hoat-dong-bao-cao
- GAP-LAY-HUB-7: cấm row tài sản trên root · OUT enqueue hoat-dong-tai-san
- auth guest: next=/cuc/dbvn · cấm AC Lưu/submit trên slug

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động quản lý, bảo trì đường bộ | Text | LOOKUP rootLine1/2 ≥16 |
| heroPhoto | (ảnh) | ImageHero | bg-home-hq · decorative · map:none |
| rowPlan | Kế hoạch bảo trì | HubRow | → hoat-dong-ke-hoach · cal |
| rowPatrol | Tuần đường / Tuần kiểm | HubRow | → hoat-dong-tuan · tools |
| rowAccept | Nghiệm thu, thanh toán | HubRow | → hoat-dong-nghiem-thu · tasks |
| rowStorm | Phòng chống thiên tai | HubRow | → hoat-dong-thien-tai · cloud |
| rowSafety | An toàn giao thông | HubRow | → hoat-dong-atgt · shield |
| rowReport | Báo cáo, thống kê | HubRow | → hoat-dong-bao-cao · chart |
| guestGate | (auth) | Navigate | next=/cuc/dbvn |

## Screens / zones (ids only)
- `#sc-hoat-dong` · `LAY-HUB`
- tabs: none · filter: none · toolbar: none · export: none
- reviewUrl: Design (role sau) · peerStdUrl: —
- Device AC: offline open · auth required · dual parity · no native alert · 6 nav rows · no asset row

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: 6 sibling hubs = pending_confirm (cấm auto start)
- OUT: hoat-dong-tai-san không enqueue từ root HUB
- devSlash: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-action-tree.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-bff-endpoints.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/STATUS.md
