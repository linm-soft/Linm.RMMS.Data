# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-storm-work
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T12:05:00.000Z
contentHash: sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631
taskId: task_4dc80685
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
sourceFormReady: no
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder ≤430 · Kind B / DES-GRID / filterBar N/A
- domain: Report/report · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP closed (ownership) · Live deferred
- FormMode↔API: hub=Placeholder keep · list deferred · auth=session next= · no Create/Edit write · Live none P1
- API mới: none · entity/migration: none/skip · parent JSON: n/a · Step 4b skip
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent StormWork* · cấm bind disasters-as-storm-work
- TZ=n/a · XCO=n/a · SHARE=n/a (autoApprove gates)
- Hub: `/cuc/thien-tai` (+twin) row work/stormWork+Sub · giữ data-placeholder=1 + «Chưa có màn hình.» · cấm Nav · sibling doc/forecast/result Out
- List `/cuc/thien-tai/ung-pho` deferred · alias `/web-rmms-ph-storm-work` hub-focus CLOSED Design
- GAP-PH-STORM-WORK-API open (non-blocking P1) · ROUTE-ALIAS CLOSED Design
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.work | stormWork | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.workSub | stormWorkSub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| hub.doc/forecast/result | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= hub path |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html
- mfeStdUrl=http://localhost:9301/web-rmms-ph-storm-work
- productRoute hub=/cuc/thien-tai · list=/ung-pho deferred
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: hub Placeholder only · Live none P1
- Cite only: Report peer rpt-thien-tai ≠ storm-work · cấm bind · cấm disasters-as-storm-work
- TZ=n/a · XCO=n/a · SHARE=n/a
- T-* (TL): giữ placeholder · auth next= · mount alias hub-focus · no invent · no Nav list · no sibling · no disasters-as-storm-work

## UNCLEAR
- GAP-PH-STORM-WORK-API = open (BE trước Live · non-blocking P1)
- GAP-PH-DOMAIN-MAP = resolved (Report ownership)
- GAP-PH-ROUTE-ALIAS = CLOSED Design → Dev mount
- NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-MFE-FEATURE-ATTR = carry / Dev optional
- NOTE-PEER-SIBLING / NOTE-OLD-ROUTE / NOTE-SCOPE = CLOSED Design

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/STATUS.md
- next: team_lead · task/web-rmms-ph-storm-work.md
