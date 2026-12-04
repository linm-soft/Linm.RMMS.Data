# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-storm-work
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631
writtenAt: 2026-11-14T12:30:00.000Z
taskId: task_aa531278
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: alias→hub-focus

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Report · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-storm-work` → Navigate `/cuc/thien-tai?focus=stormWork` · **cấm** `/ung-pho` P1
- 1 nút hub work/stormWork (+ twin) · **giữ** data-placeholder=1 · **cấm** Nav · sibling Out write · no StormWork*
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/thien-tai…`
- yarn build PASS · BE untouched · E2E cấm @ Dev
- open: GAP-PH-STORM-WORK-API → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.work | stormWork | Placeholder | data-placeholder=1 · data-feature · cấm Nav |
| hub.workSub | stormWorkSub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/thien-tai |
| std.alias | PH-STD | Navigate | → /cuc/thien-tai?focus=stormWork |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-work
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html

## API / tasks (ids only)
- Live GET/Write: none · FormMode: Placeholder hub
- entity/migration/BFF invent: none
- cite only: Report peer rpt-thien-tai ≠ storm-work · cấm disasters-as-storm-work
- T-01…T-06: **done**
- T-QA-*: pending (queued e2e)
- APIs bound: none · debt: GAP-PH-STORM-WORK-API

## UNCLEAR
- none blocking Dev P1
- GAP-PH-STORM-WORK-API reopen when Live list

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/implement/web-rmms-ph-storm-work.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/STATUS.md
