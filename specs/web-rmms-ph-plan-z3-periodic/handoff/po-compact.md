# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z3-periodic
packKind: list
role: po
status: confirmed
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T03:20:00.000Z
contentHash: sha256:9c151ffb28b7557ed76db2dbc28dce62e11194081ceafc80aadf426e539e8c76
sourceFormReady: no
autoApprove: ON

## Decisions
- changeScope: edit_page (bác new_page / MFE Asset)
- DoD P1: hub+twin · 1 nút planZone3×planPeriodic · giữ data-placeholder=1 + «Chưa có màn hình.»
- Live list: none P1 · PH-LIST deferred · cấm Nav / mock / map workType
- write: Out · filterBar/DES-GRID: N/A phone
- formPattern: Mobile hub placeholder · không Kind B
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService · bff Mobile :5202 · cấm ERP.* / Web BFF
- GAP → SA/BE · autoApprove Design next

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone3 | planZone3 | Accordion | LOOKUP · expand only |
| hub.planPeriodic | planPeriodic | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-3/dinh-ky` deferred · PH-STD `/web-rmms-ph-plan-z3-periodic`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z3-periodic
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode→API: Placeholder hub · no Live GET bind
- nearest cite: GET maintenance/work-orders · integration/departments|org-units
- real-data §A+§B: PASS (GAP) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## AC / Leave (slim)
- AC: 1 nút · giữ placeholder · no Nav/list · no hardcode VN · no Live/write
- Leave: siblings zone1/2/4 · z3 routine/emergency · planInfo · invent controller · AllowedWorkTypes map
- GAP: WORKTYPE · ZONE-CODE · LIST-API · DOMAIN-MAP · ROUTE-ALIAS

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-periodic/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-periodic-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-periodic-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-periodic/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-periodic/STATUS.md
