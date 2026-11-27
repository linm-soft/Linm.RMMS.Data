# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-pay
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T10:42:00.000Z
contentHash: sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35
taskId: task_1f3cf9fe
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
sourceFormReady: no
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder ≤430 · Kind B / DES-GRID / filterBar N/A
- domain: Contract/contract · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP closed (ownership) · Live deferred
- FormMode↔API: hub=Placeholder keep · list deferred · auth=session next= · no Create/Edit write · Live none P1
- API mới: none · entity/migration: none/skip · parent JSON: n/a · Step 4b skip
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent PhPay* · cấm bind contracts-as-pay
- TZ=n/a · XCO=n/a · SHARE=n/a (autoApprove gates)
- Hub: `/cuc/nghiem-thu` (+twin) row pay/acceptPay+Sub · giữ data-placeholder=1 + «Chưa có màn hình.» · cấm Nav · accept Out
- List `/cuc/nghiem-thu/thanh-toan` deferred · alias `/web-rmms-ph-pay` hub-focus CLOSED Design
- GAP-PH-PAY-API open (non-blocking P1) · ROUTE-ALIAS CLOSED Design
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.pay | acceptPay | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.paySub | acceptPaySub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| hub.accept | acceptList | — | OUT peer |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= hub path |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html
- mfeStdUrl=http://localhost:9301/web-rmms-ph-pay
- productRoute hub=/cuc/nghiem-thu · list=/thanh-toan deferred
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: hub Placeholder only · Live none P1
- Cite only: GET …/contract/contracts ≠ pay · cấm bind
- TZ=n/a · XCO=n/a · SHARE=n/a
- T-* (TL): giữ placeholder · auth next= · mount alias hub-focus · no invent · no Nav list · no accept · no contracts-as-pay

## UNCLEAR
- GAP-PH-PAY-API = open (BE trước Live · non-blocking P1)
- GAP-PH-DOMAIN-MAP = resolved (Contract ownership)
- GAP-PH-ROUTE-ALIAS = CLOSED Design → Dev mount
- NOTE-PEER-ACCEPT / NOTE-NEAR-CONTRACT / NOTE-OLD-ROUTE / NOTE-SCOPE = CLOSED Design

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/STATUS.md
- next: team_lead · task/web-rmms-ph-pay.md
