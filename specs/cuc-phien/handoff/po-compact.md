# Handoff compact — po

schemaVersion: 1
feature: cuc-phien
packKind: list
role: po
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:46:30.000Z
taskId: task_66ddccab
autoApprove: ON
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native) · web CucInspectListPage live
- formPattern: N/A (read-only list · no submit)
- Pattern: Screen list · `#sc-cuc-phien` · web `data-testid=cuc-inspect`
- grid_standard: mobile_list_readonly · **cấm** Kind B invent / LinErpListFilterBar / export / FAB
- Leave: N/A (read-only)
- mfe / be: URL-MAP GET `patrol/sessions` · Mobile.Bff proxy · cấm invent · cấm ERP.* · cấm mfeStdUrl
- CTX: created `docs/context/features/cuc-phien.md`
- open questions: none
- sibling enqueue: none (GAP-MOB-ACT-06/07)
- Step 4b: Skip

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | LOOKUP dash.inspect |
| filterZone | khu·kỳ | QueryParams | zone/from/to entry |
| rowTitle | code\|\|route | Text | GET ≥16 |
| rowMeta | route·plannedDate | Text | 13 |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |

## Screens / zones (ids only)
- `#sc-cuc-phien` · DES-MOB-CUC-PHIEN · tabs: none
- entry: `cuc-van-hanh` tile inspect · query zone/from/to
- peerStdUrl: — · reviewUrl: Design dual (pending)
- Grid AC: Kind B full **N/A** · drilldown list only

## API / tasks (ids only)
- FormMode↔API: read-only GET `patrol/sessions` (patrolType=Tuần kiểm · zoneOrgCode · fromDate · toDate · pageSize 500 · max 20 pages)
- BFF: mobile-bff proxy · resource `patrol/sessions`
- real-data §A/B: PASS · write=— · §D/E none · status chip OUT
- Device AC: GPS N/A · offline=error+retry · leave N/A · typography 13/≥16
- devSlash: `/agent-dev-ios` + `/agent-dev-android`

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/po/requirement.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-phien.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md

## Next
| Role | Need |
|------|------|
| Design | dual `#sc-cuc-phien` · control-map §B · reviewUrl · **cấm** Kind B invent |
| SA | giữ path `patrol/sessions` · no migration |
| TL/Dev | `/agent-dev-ios` + `/agent-dev-android` · cấm demoItems |
