# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-storm-doc
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de
writtenAt: 2026-11-14T11:05:00.000Z
taskId: task_3901c4cf
changeScope: edit_page
sourceFormReady: no
autoApprove: ON
e2eQa: queued
design_confirm: approve
solution_confirm: approve
nextRole: dev

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder ≤430 · Kind B/DES-GRID/filterBar N/A
- Goal P1: 1 nút hub `/cuc/thien-tai` (+twin) row doc · stormDoc+stormDocSub+placeholder · giữ data-placeholder=1 · «Chưa có màn hình.» · cấm Nav
- route_confirm: mount `/web-rmms-ph-storm-doc` hub-focus stub · list `/van-ban` deferred không mount · auth next= · public /cuc+hotline keep
- Live none P1 · cấm invent StormDoc* · cấm bind official-docs-as-storm-doc · cấm ERP.* / Web BFF · Step 4b skip
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC only
- GAP-PH-STORM-DOC-API open non-blocking · DOMAIN-MAP closed · ROUTE-ALIAS CLOSED Design
- T-01 hub keep · T-02 std mount · T-03 auth · T-04 LOOKUP · T-05 negative Live/list · T-06 implement→QA
- next: `/agent-dev` · E2E chỉ `/agent-qa*`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.doc | stormDoc | Placeholder | data-placeholder=1 · cấm Nav |
| hub.docSub | stormDocSub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| hub.forecast/work/result | — | — | OUT |
| list.* | — | — | deferred · no mount P1 |
| auth.gate | login | Navigate | next= |
| std.alias | hub-focus | Stub | /web-rmms-ph-storm-doc |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-doc
- productHub: /cuc/thien-tai · twin /hoat-dong/thien-tai

## API / tasks (ids only)
- Live: none P1 · cite only report/official-docs ≠ storm-doc
- T-01…T-06 → Dev; QA scenarios+E2E queued
- task full: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/task/web-rmms-ph-storm-doc.md

## UNCLEAR
- GAP-PH-STORM-DOC-API = open (BE trước Live · non-blocking P1)

## Full paths
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/task/web-rmms-ph-storm-doc.md
- prior: handoff/sa-compact.md · design-compact.md · po-compact.md · data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/STATUS.md
