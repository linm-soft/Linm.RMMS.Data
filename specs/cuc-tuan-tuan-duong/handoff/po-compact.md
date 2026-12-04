# Handoff compact — po

schemaVersion: 1
feature: cuc-tuan-tuan-duong
packKind: list
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T23:32:20.000Z
taskId: task_8c7ea0ef
changeScope: new_page
lane: mobile

## Decisions
- DoD: `/cuc/tuan/tuan-duong` = live GET patrol/sessions?patrolType=Tuần đường · search · pager · dual chrome · empty/error+retry
- Owner slug = cuc-tuan-tuan-duong · twin hoat-dong-tuan-tuan-duong = shared_action reuse · **cấm** fork/re-enqueue
- Detail: row tap nav-only → cuc-tuan-tuan-duong-detail · **không** start/embed trong pack list
- FilterBar: 1 search row · export **none** · pageSize 20
- API: giữ patrol/sessions · **cấm invent** · **cấm** typed CRUD / ERP / mfeStdUrl
- autoApprove: ON · hash skip analy (contentHash control-hint-20261118)

## Screens / zones (ids only)
- PH-01 screen · PH-02 search · PH-03 list · PH-04 empty/error · PH-05 pager
- reviewUrl= (Design) · peerStdUrl= — · demo=N/A

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| navBack/title | BackButton/NavTitle | hub / Tuần đường |
| searchInput/Btn | SearchField/TextButton | PH-02 · page=1 |
| listHost + rows | List/Text/Chip | code·route·status·date·user·km |
| empty/error/retry | EmptyState/SecondaryButton | PH-04 |
| pager* | IconButton/Text | PH-05 · size 20 |

## Action tree (1=1)
- cuc-tuan-tuan-duong = owner list P1
- chrome/GET/search/pager = same-slug · no enqueue
- twin / detail / tuan-kiem / export/CRUD = **không** enqueue

## Device AC (ids)
- AC-01..10 · dual iOS=Android · twin same surface · fail→retry no mock

## real-data
- §A/B cite analy · prefix mobile-bff/api/v1 · write=OUT list

## UNCLEAR
- none (twin + detail timing **closed** by PO)

## Full paths
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/handoff/data_analy-compact.md

## Handoff → design
- Next: /agent-design-mobile · ui/design.md · ux-analy · prototype ios/android
- Must: PH zones · dual · no export CTA · cite §B
