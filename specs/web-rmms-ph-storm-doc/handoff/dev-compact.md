# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-storm-doc
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de
writtenAt: 2026-11-14T11:10:00.000Z
taskId: task_0f51f407
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: alias→hub-focus

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Report · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-storm-doc` → Navigate `/cuc/thien-tai?focus=stormDoc` · **cấm** `/van-ban` P1
- 1 nút hub doc/stormDoc (+ twin) · **giữ** data-placeholder=1 · **cấm** Nav · sibling Out write · no StormDoc*
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/thien-tai…`
- yarn build PASS · BE untouched · E2E cấm @ Dev
- open: GAP-PH-STORM-DOC-API → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.doc | stormDoc | Placeholder | data-placeholder=1 · data-feature · cấm Nav |
| hub.docSub | stormDocSub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/thien-tai |
| std.alias | PH-STD | Navigate | → /cuc/thien-tai?focus=stormDoc |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-doc
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html

## API / tasks (ids only)
- Live GET/Write: none · FormMode: Placeholder hub
- entity/migration/BFF invent: none
- cite only: GET …/report/official-docs ≠ storm-doc
- T-01…T-06: **done**
- T-QA-*: pending (queued e2e)
- APIs bound: none · debt: GAP-PH-STORM-DOC-API

## UNCLEAR
- none blocking Dev P1
- GAP-PH-STORM-DOC-API reopen when Live list

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/implement/web-rmms-ph-storm-doc.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/STATUS.md
