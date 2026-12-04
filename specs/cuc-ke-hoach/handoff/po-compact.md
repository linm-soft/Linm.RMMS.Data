# Handoff compact — po

schemaVersion: 1
feature: cuc-ke-hoach
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T23:10:00.000Z
priorHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native dual · BY-URL `/cuc/ke-hoach` · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- DoD: auth + title + planInfo nav + 4 accordion × 3 placeholder kids + focus · back cuc-dbvn
- open questions: none
- twin: hoat-dong-ke-hoach = pending_confirm (cấm auto start)
- cấm invent kid BY-URL / typed CRUD / work-orders bind trên hub / toolbar-export
- hash skip analy: reused control-hint + real-data · cấm re-scan demo

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal |
| rowPlanInfo | Thông tin chung | HubRow | → cuc-ke-hoach-thong-tin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 · local |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op · pending |
| pendingCopy | Chưa có màn hình. | Text | caption |

## Screens / zones (ids only)
- `#sc-cuc-ke-hoach` · `LAY-PLAN` · `PH-HUB`
- tabs: none · toolbar: none
- AC: AUTH/HUB/NAV/ACC/PLACE/FOCUS/OFF/OUT (dual)
- reviewUrl: N/A (po)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- action-tree: owner hub only · cite thong-tin* · kids no enqueue
- enqueue: hoat-dong-ke-hoach pending_confirm only

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/STATUS.md
