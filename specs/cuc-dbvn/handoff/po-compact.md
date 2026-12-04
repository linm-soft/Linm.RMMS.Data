# Handoff compact — po

schemaVersion: 1
feature: cuc-dbvn
packKind: hub
role: po
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T20:55:00.000Z
contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- Pattern: Hub · Screens: `#sc-cuc-dbvn` / `LAY-HUB` only
- Grid AC: N/A · Report AC: N/A
- Leave dirty: N/A
- mfe / be: native · URL-MAP `/cuc/dbvn` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- controlHint cite: specs/_data-analy/cuc-dbvn-control-hint.md
- open questions: none
- autoApprove: ON · hashSkip: yes (GAP-PO-DEMO-RESCAN-01)
- siblings pending_confirm: cuc-ke-hoach · cuc-tuan · cuc-nghiem-thu · cuc-thien-tai · cuc-atgt · cuc-bao-cao
- cấm invent rootAsset · cấm AC Lưu/submit trên slug

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP rootLine1/2 ≥16 |
| heroPhoto | home hero | Image | decorative · map:none |
| rowPlan | Kế hoạch bảo trì | HubRow | → cuc-ke-hoach · cal |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm… | HubRow | → cuc-tuan · tools |
| rowAccept | Nghiệm thu, thanh toán | HubRow | → cuc-nghiem-thu · tasks |
| rowStorm | Phòng chống thiên tai | HubRow | → cuc-thien-tai · cloud |
| rowSafety | An toàn giao thông | HubRow | → cuc-atgt · shield |
| rowReport | Báo cáo, thống kê | HubRow | → cuc-bao-cao · chart |
| viewChip | Cục đường bộ Việt Nam | Chip | optional · canPickRole → role-gate |

## Screens / zones (ids only)
- `#sc-cuc-dbvn` · `LAY-HUB` · `data-testid=cuc-home`
- tabs: none
- reviewUrl: Design (role sau) · peerStdUrl: —
- Device AC: offline open · auth required · dual parity · no native alert · 6 nav rows

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: cuc-ke-hoach · cuc-tuan · cuc-nghiem-thu · cuc-thien-tai · cuc-atgt · cuc-bao-cao = pending_confirm
- devSlash: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-action-tree.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-bff-endpoints.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/STATUS.md
