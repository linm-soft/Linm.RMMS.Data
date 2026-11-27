# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-accept
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T10:02:00.000Z
contentHash: sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5
taskId: task_6287e944
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- domain: Patrol/patrol · resource nghiem-thu · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP resolved
- FormMode↔API: hub=nav only · list=GET nghiem-thu?search&page&pageSize RO · detail=GET {id} RO · auth=session next= · no Create/Edit write
- API mới: none · entity/migration: none/skip · parent JSON: n/a
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent PhAccept*
- TZ=n/a · XCO=n/a · SHARE=tenant_keep (autoApprove gates)
- Hub: `/cuc/nghiem-thu` acceptList/Sub bỏ placeholder → `/cuc/nghiem-thu/danh-sach` · twin `/hoat-dong/nghiem-thu` nếu hàng · cấm acceptPay · bare old route out
- DES-GRID / filterBar / report / GPS: N/A Out · write/media = peer NT Out
- GAP-PH-ROUTE-ALIAS: Design chốt alias→product · Dev mount
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.accept | acceptList/Sub | Button/Nav | → /cuc/nghiem-thu/danh-sach · bỏ wait |
| hub.twin | same | Button/Nav | twin list nếu hàng |
| hub.pay | acceptPay | — | OUT |
| list.search | search | Text/Search | GET Live |
| list.row | code/route/status/result | ListRow | RO |
| list.pager | page/pageSize | Pager | query |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |
| detail.* | NghiemThuDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/nghiem-thu/danh-sach |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html
- mfeStdUrl=http://localhost:9301/web-rmms-ph-accept
- productRoute=/cuc/nghiem-thu/danh-sach · /:id
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: List(+Detail RO) · API-01 GET …/patrol/nghiem-thu?search&page&pageSize · API-02 GET …/patrol/nghiem-thu/{id}
- TZ=n/a · XCO=n/a · SHARE=tenant_keep
- T-* (TL): hub wire · list+detail Live · auth next= · mount alias · no invent PhAccept* · no write · no acceptPay

## UNCLEAR
- GAP-PH-DOMAIN-MAP = resolved
- GAP-PH-ROUTE-ALIAS → Dev mount
- NOTE-PEER-PAY / NOTE-OLD-ROUTE / NOTE-PEER-WRITE / NOTE-SCOPE = CLOSED Design

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/STATUS.md
- next: team_lead · task/web-rmms-ph-accept.md
