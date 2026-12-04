# Handoff compact — po

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T02:10:00.000Z
taskId: task_d85dab9f

## Decisions
- changeScope: new_page (list RO · session picker + search + findings + journal + pager)
- formPattern: N/A · write=none trên slug
- route: `/cuc/tuan/tuan-kiem` · PatrolInspectListPage cite · native · cấm mfeStdUrl
- twin: hoat-dong-tuan-tuan-kiem = shared_action reuse · owner=this pack · không fork/re-enqueue
- detail: cuc-tuan-tuan-kiem-detail sibling tap · cấm embed · không enqueue từ list PO
- session gate HARD · export/CRUD/ERP/invent path = OUT
- open→closed: twin ownership + detail timing (TL after list land)

## Screens / zones (ids only)
- PH-00 TopBar · PH-01 sessionPicker · PH-02 search+findings · PH-03 journal · PH-04 empty/error · PH-05 pager
- dual chrome iOS=Android (copy từ control-hint)
- reviewUrl= (Design next) · peerStdUrl= — · demo=N/A

## Action tree (slim)
- this: cuc-tuan-tuan-kiem (list)
- chrome/GET cùng slug: cấm enqueue
- back: cuc-tuan reuse
- twin: hoat-dong-tuan-tuan-kiem reuse · không
- detail sibling: cite only · không từ list turn
- OUT enqueue: export / CRUD / cuc-tuan-tuan-duong CTA

## Device AC (ids)
- AC-CTTK-01..11 · dual · session gate · haystack · pager20 · empty/retry · no mock · no export

## API / bind (ids only)
- GET patrol/sessions?patrolType=Tuần kiểm
- GET patrol/findings?sessionId&page&pageSize=20
- GET …/reviewed-journal-lines
- OUT: invent · findings-without-session · POST/PUT/DELETE · export · ERP

## real-data
- §A/B cited · priorHash control-hint-20261119 · hash skip · cấm re-scan

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/handoff/data_analy-compact.md
