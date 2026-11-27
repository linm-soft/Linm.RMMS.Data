# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-pay
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35
writtenAt: 2026-11-14T17:40:00.000Z
taskId: task_5b302580
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: alias→hub-focus

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Contract · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-pay` → Navigate `/cuc/nghiem-thu?focus=acceptPay` · **cấm** `/thanh-toan` P1
- 1 nút hub pay/acceptPay (+ twin) · **giữ** data-placeholder=1 · **cấm** Nav · accept peer Out write · no PhPay*
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/nghiem-thu…`
- yarn build PASS · BE untouched · E2E cấm @ Dev
- open: GAP-PH-PAY-API → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.pay | acceptPay | Placeholder | data-placeholder=1 · data-feature · cấm Nav |
| hub.paySub | acceptPaySub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/nghiem-thu |
| std.alias | PH-STD | Navigate | → /cuc/nghiem-thu?focus=acceptPay |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-pay
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html

## API / tasks (ids only)
- Live GET/Write: none · FormMode: Placeholder hub
- entity/migration/BFF invent: none
- cite only: GET …/contract/contracts ≠ pay
- T-HUB/MOUNT/AUTH/LABEL/NEG/PARITY: **done**
- T-QA-*: pending (queued e2e)
- APIs bound: none · debt: GAP-PH-PAY-API

## UNCLEAR
- none blocking Dev P1
- GAP-PH-PAY-API reopen when Live list

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/implement/web-rmms-ph-pay.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/STATUS.md
