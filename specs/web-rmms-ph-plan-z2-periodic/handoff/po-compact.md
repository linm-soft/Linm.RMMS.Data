# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z2-periodic
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T02:20:00.000Z
contentHash: sha256:84c0946aec529718b474b78e1543ebf5338afe19001a2815ed8af1ffe42804b3
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · packKind: list confirm
- formPattern: Mobile hub placeholder · N/A ERP Kind B / Modal
- DoD: 1 nút planZone2×planPeriodic «Sửa chữa định kỳ» · **giữ** data-placeholder=1 + LOOKUP placeholder · **cấm** Nav list P1
- Twin hub /hoat-dong/ke-hoach cùng 1 nút nếu có
- Live list: none P1 · PH-LIST deferred · sourceFormReady=no
- Write: Out · GPS: none · filterBar Kind B: N/A · Report AC: N/A
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService · bff Mobile :5202 · cấm ERP.* · cấm Web BFF
- Labels: LOOKUP web-rmms-activity · cấm hardcode VN mới
- autoApprove: ON → Design next

## Inventory (slim)
| id | label | controlHint | AC |
|----|-------|-------------|-----|
| hub.planZone2 | planZone2 | Accordion | expand only |
| hub.planPeriodic | planPeriodic | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| public.keep | /cuc+hotline | — | giữ mở |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-2/dinh-ky` deferred · PH-STD `/web-rmms-ph-plan-z2-periodic`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z2-periodic
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- Live GET: none P1 · Write: none
- cite only: GET maintenance/work-orders · integration/departments|org-units
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → SA/BE
- Leave: zone1/3/4 · zone2 routine/emergency · planInfo · mock list · map workType
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE: cấm map repair/inspect/emergency
- GAP-PH-ZONE-CODE: chưa mã Khu 2
- GAP-PH-LIST-API: không invent controller
- GAP-PH-DOMAIN-MAP: SA khi Live
- GAP-PH-ROUTE-ALIAS: Design reviewUrl · Dev không mount list P1

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-periodic/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z2-periodic-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z2-periodic-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-periodic/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-periodic/STATUS.md
