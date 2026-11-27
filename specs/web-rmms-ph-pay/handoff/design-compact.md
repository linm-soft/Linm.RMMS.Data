# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-pay
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35
writtenAt: 2026-11-14T10:35:00.000Z
taskId: task_2c5c9f70
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/nghiem-thu` (+ twin) row `pay` / LOOKUP `acceptPay`+`acceptPaySub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/nghiem-thu` · list `/thanh-toan` deferred · alias `/web-rmms-ph-pay` = hub-focus stub
- Live P1: **none** · cite only contract/contracts ≠ pay · cấm invent PhPay* · write Out
- sibling accept Out · bare `/nghiem-thu` Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard / DES-RPT: N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-PAY-API · GAP-PH-DOMAIN-MAP → SA · ROUTE-ALIAS hub-focus CLOSED Design

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.pay | acceptPay | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.paySub | acceptPaySub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.accept | acceptList | — | OUT peer |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-pay
- mfeStdUrl: http://localhost:9301/web-rmms-ph-pay

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/contract/contracts · web-bff cite
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A

## UNCLEAR
- GAP-PH-PAY-API → SA/BE (cấm invent · cấm bind contracts)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-ACCEPT · NOTE-NEAR-CONTRACT · NOTE-OLD-ROUTE · NOTE-SCOPE → CLOSED Design

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/STATUS.md
