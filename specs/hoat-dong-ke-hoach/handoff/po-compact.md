# Handoff compact — po

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T06:37:21.000Z
priorHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
taskId: task_916d231a

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native dual · BY-URL `/hoat-dong/ke-hoach` · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- DoD: auth + title + planInfo nav + 4 accordion × 3 placeholder kids + focus · back hoat-dong
- open questions: none
- twin: cuc-ke-hoach = done · cite share PlanHubPage · cấm overwrite
- sibling pending_confirm: hoat-dong-ke-hoach-thong-tin (+ detail qua list) · cấm auto start
- cấm invent kid BY-URL / typed CRUD / work-orders bind trên hub / toolbar-export
- hash skip analy: reused control-hint + real-data · cấm re-scan demo

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal |
| rowPlanInfo | Thông tin chung | HubRow | → hoat-dong-ke-hoach-thong-tin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 · local |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op · pending |
| pendingCopy | Chưa có màn hình. | Text | caption |

## Screens / zones (ids only)
- `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB`
- tabs: none · toolbar: none
- AC: AUTH/HUB/NAV/ACC/PLACE/FOCUS/OFF/OUT (dual)
- reviewUrl: N/A (po)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- action-tree: owner hub only · cite thong-tin* pending_confirm · kids no enqueue
- enqueue: hoat-dong-ke-hoach-thong-tin = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md
