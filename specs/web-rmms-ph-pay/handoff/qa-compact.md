# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-pay
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T10:44:00.000Z
taskId: task_a3bb9925
contentHash: sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35
changeScope: edit_page
formPattern: Mobile hub placeholder ≤430
formType: phone-hub-placeholder
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · alias `/web-rmms-ph-pay` → hub-focus · product `/cuc/nghiem-thu?focus=acceptPay` · twin `/hoat-dong/nghiem-thu`
- Live: none P1 · **cấm** PhPay*/ERP.* · write Out · list `/thanh-toan` deferred · accept peer Out
- runtime: docker healthy · start:std reuse `:9301` · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa: PASS soft → `_capture_ph_pay.mjs` PASS (S0/S1/QA-20 hard)
- T-QA-HUB/MOUNT/TYP/LABEL/AUTH/TAB/PARITY/NEG PASS · S0/S1/QA-20 PNG distinct
- soft: GAP-QA-DEEPLINK-CUC (alias/product → `/m/tuan-duong`) · twin stable
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.pay (field=pay) | Placeholder | S0 focus=1 · S1 keep · no Nav |
| hub.paySub | Text RO | LOOKUP sub PASS |
| hub.placeholder | Text RO | «Chưa có màn hình.» |
| hub.accept | Button/Nav | OUT peer wired S1 |
| list.* | — | WAIVE deferred |
| auth.gate | Navigate next= | QA-20 `/m/dang-nhap?next=/cuc/nghiem-thu` |
| write / Kind B | — | WAIVE P1 |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · LAY-NT · DES-MOB-TABBAR
- screens: specs/web-rmms-ph-pay/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-pay` · twin=`/hoat-dong/nghiem-thu`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-HUB-01 · T-QA-MOUNT-01 · T-QA-TYP-01 · T-QA-LABEL-01 · T-QA-AUTH-01 · T-QA-TAB-01 · T-QA-PARITY-01 · T-QA-NEG-01 PASS
- Live GET/Write: none · debt GAP-PH-PAY-API
- entity/migration/BFF invent: none · BE KEEP · Step 4b SKIP

## UNCLEAR
- none blocking QA P1
- GAP-QA-DEEPLINK-CUC soft → Review
- GAP-PH-PAY-API open non-blocking

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/implement/web-rmms-ph-pay.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-pay taskId=task_a3bb9925 -->
