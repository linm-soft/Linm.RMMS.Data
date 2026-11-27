# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-storm-doc
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T11:00:00.000Z
contentHash: sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de
taskId: task_32aa64e9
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
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent StormDoc* · cấm bind official-docs-as-storm-doc
- TZ=n/a · XCO=n/a · SHARE=n/a (autoApprove gates)
- Hub: `/cuc/thien-tai` (+twin) row doc/stormDoc+Sub · giữ data-placeholder=1 + «Chưa có màn hình.» · cấm Nav · sibling forecast/work/result Out
- List `/cuc/thien-tai/van-ban` deferred · alias `/web-rmms-ph-storm-doc` hub-focus CLOSED Design
- GAP-PH-STORM-DOC-API open (non-blocking P1) · ROUTE-ALIAS CLOSED Design
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.doc | stormDoc | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.docSub | stormDocSub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| hub.forecast/work/result | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= hub path |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html
- mfeStdUrl=http://localhost:9301/web-rmms-ph-storm-doc
- productRoute hub=/cuc/thien-tai · list=/van-ban deferred
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: hub Placeholder only · Live none P1
- Cite only: GET …/report/official-docs ≠ storm-doc · cấm bind
- TZ=n/a · XCO=n/a · SHARE=n/a
- T-* (TL): giữ placeholder · auth next= · mount alias hub-focus · no invent · no Nav list · no sibling · no official-docs-as-storm-doc

## UNCLEAR
- GAP-PH-STORM-DOC-API = open (BE trước Live · non-blocking P1)
- GAP-PH-DOMAIN-MAP = resolved (Report ownership)
- GAP-PH-ROUTE-ALIAS = CLOSED Design → Dev mount
- NOTE-PEER-SIBLING / NOTE-NEAR-OFFICIAL / NOTE-OLD-ROUTE / NOTE-SCOPE = CLOSED Design

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-doc-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-doc-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/STATUS.md
- next: team_lead · task/web-rmms-ph-storm-doc.md
