# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-plan-z3-sudden
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:787be66858da7f14aa9300922f9196c22180d1364231dc797063bd6167b9ee45
writtenAt: 2026-11-14T03:45:00.000Z
taskId: task_6751ece5
autoApprove: true
e2eQa: queued
solution_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · N/A ERP Modal/filterBar
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService · BFF Mobile :5202 proxy · **no** P1 HTTP
- DOMAIN-MAP slug → Maintenance provisional · GAP-PH-DOMAIN-MAP **open** until Live (slug chưa có row)
- FormMode↔API: Placeholder hub only · **no** Live GET/Write bind P1
- cite only: GET maintenance/work-orders · integration/departments|org-units · **cấm** bind
- entity/migration: none · Step 4b skip @ SA
- TZ=none · XCO=none · SHARE=n/a (re-open when Live)
- 1 nút planZone3×planEmergency · **giữ** data-placeholder=1 · **cấm** Nav list · alias hub-focus
- cấm invent Zone3Sudden* / list API · cấm ERP.* · cấm web-bff · cấm workType map (literal emergency = bẫy)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone3 | planZone3 | Accordion | LOOKUP · expand only |
| hub.planEmergency | planEmergency | Placeholder | data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z3-sudden

## API / tasks (ids only)
- FormMode↔API: Placeholder · no Live
- entity/migration: none
- TZ/XCO/SHARE: none / none / n/a
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API → BE when Live
- GAP-PH-DOMAIN-MAP → SA reopen when Live
- GAP-PH-ROUTE-ALIAS → Dev (hub-focus · no list mount)
- GAP-PH-META-ATTR → Dev meta-only · cấm Nav
- none blocking SA P1

## Full paths
- solution: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/ui/design.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/handoff/design-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/STATUS.md
