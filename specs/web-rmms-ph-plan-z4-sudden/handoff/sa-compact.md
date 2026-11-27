# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-plan-z4-sudden
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e
writtenAt: 2026-11-14T04:50:00.000Z
taskId: task_7170ceda
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService Maintenance · BFF Mobile :5202 proxy
- DOMAIN-MAP slug `web-rmms-ph-plan-z4-sudden` → maintenance · GAP-PH-DOMAIN-MAP ownership closed · Live deferred
- FormMode↔API: Placeholder hub · **no** Live GET/write P1 · **cấm** Nav list · **cấm** map literal emergency workType
- cite only: GET work-orders · integration/departments|org-units
- entity/migration: **none** · Step 4b skip @ SA
- TZ/XCO/SHARE: n/a / n/a / n/a (P1) · reopen khi Live
- write Out · cấm invent Sudden*/DotXuat* · cấm ERP.* · cấm web-bff client
- Dev P1: giữ placeholder · meta-only OK · alias hub-focus · cấm list mount

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone4 | planZone4 | Accordion | LOOKUP · expand only |
| hub.planEmergency | planEmergency | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/ui/prototype/index.html
- peerStdUrl / mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z4-sudden

## API / tasks (ids only)
- FormMode↔API: Placeholder · Live none P1
- entity/migration: none
- TZ/XCO/SHARE: n/a / n/a / n/a
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API → BE/SA re-pass trước Live
- GAP-PH-ROUTE-ALIAS / META-ATTR → Dev
- none blocking placeholder DoD

## Full paths (Read only if needed)
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-sudden-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/STATUS.md
