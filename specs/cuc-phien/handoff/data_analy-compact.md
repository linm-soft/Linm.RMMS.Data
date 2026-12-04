# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-phien
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:41:55.000Z
taskId: task_870db933

## Decisions
- changeScope: new_page (native) · web CucInspectListPage live
- formPattern: N/A (read-only list · no form submit on owner)
- mfe / be: web `/cuc/phien` · URL-MAP GET `/patrol/sessions` · Mobile.Bff proxy · cấm invent path
- CTX: MISSING `docs/context/features/cuc-phien.md` — PO tạo từ artifacts
- open questions: none (UI) · CTX file gap for PO

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | LOOKUP dash.inspect |
| zoneOrgCode | khu | QueryText | URL zone → filter |
| fromDate/toDate | kỳ | Date (query) | URL from/to |
| rowTitle | code\|\|route | Text | GET sessions |
| rowMeta | route · plannedDate | Text | GET |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- `#sc-cuc-phien` · web `data-testid=cuc-inspect`
- tabs: none
- entry: `cuc-van-hanh` tile inspect · query zone/from/to
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: read-only GET `patrol/sessions` (patrolType=Tuần kiểm · zoneOrgCode · fromDate · toDate · pageSize 500)
- BFF table: mobile-bff proxy · resource `patrol/sessions`
- real-data §A/B: PASS · §D map none · §E progress none (status DTO unused on web)
- sibling enqueue: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md
