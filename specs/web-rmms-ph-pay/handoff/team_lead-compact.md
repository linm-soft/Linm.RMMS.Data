# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-pay
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35
writtenAt: 2026-11-14T10:55:00.000Z
taskId: task_980196b5
changeScope: edit_page
autoApprove: ON
e2eQa: ON (queued qa only)
sourceFormReady: no
nextRole: dev

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder ≤430 · Kind B / DES-GRID / filterBar N/A
- route_confirm: mount_alias_hub_focus `/web-rmms-ph-pay` → `/cuc/nghiem-thu` · list `/thanh-toan` deferred · twin `/hoat-dong/nghiem-thu` nếu hàng
- Hub: 1 nút acceptPay+Sub · **giữ** data-placeholder=1 + «Chưa có màn hình.» · **cấm** Nav · accept Out
- Live: none P1 · cite contracts ≠ pay · cấm invent PhPay* · cấm write · cấm ERP.*/Web BFF
- Auth next=/cuc/nghiem-thu · public /cuc+hotline keep
- Labels: useFormOptions web-rmms-activity / LOOKUP acceptPay+Sub+placeholder
- T-*: T-HUB · T-MOUNT · T-AUTH · T-LABEL · T-NEG · T-PARITY (no T-LIST/T-DETAIL P1)
- GAP-PH-PAY-API open non-blocking · DOMAIN/ROUTE RESOLVED · API mới=none · migration=skip
- next: dev implement · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.pay | acceptPay | Placeholder | T-HUB · giữ data-placeholder=1 · cấm Nav |
| hub.paySub | acceptPaySub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| hub.accept | acceptList | — | OUT peer |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | T-AUTH next= hub |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-pay
- productRoute: hub=/cuc/nghiem-thu · list deferred

## API / tasks (ids only)
- Live bind: none P1 · cite GET …/contract/contracts ≠ pay · cấm bind
- T-HUB · T-MOUNT · T-AUTH · T-LABEL · T-NEG · T-PARITY
- Grid AC G1–G10 hub-placeholder · Leave invent/Nav-list/accept/contracts/write/KindB

## UNCLEAR
- GAP-PH-PAY-API = open (non-blocking P1 · BE trước Live)
- GAP-PH-DOMAIN-MAP / ROUTE-ALIAS = RESOLVED · NOTE-* CLOSED Leave

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/task/web-rmms-ph-pay.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/design.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/STATUS.md
- next: dev · implement/web-rmms-ph-pay.md
