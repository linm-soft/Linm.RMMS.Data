# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z1-sudden
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T08:31:08.923Z
contentHash: sha256:9478aa554eecf8f85407c6afdb1b7732a547870c0d4f2b1c738b0efa0858b359
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · packKind: list confirm
- formPattern: Mobile hub placeholder · N/A ERP Kind B / Modal
- DoD: 1 nút planZone1×planEmergency «Sửa chữa đột xuất» · **giữ** data-placeholder=1 + LOOKUP placeholder · **cấm** Nav list P1
- Twin hub /hoat-dong/ke-hoach cùng 1 nút nếu có
- Live list: none P1 · PH-LIST `/khu-1/dot-xuat` deferred · sourceFormReady=no
- Write: Out · GPS: none · filterBar Kind B: N/A · Report AC: N/A
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService · bff Mobile :5202 · cấm ERP.* · cấm Web BFF
- Labels: LOOKUP web-rmms-activity · cấm hardcode VN mới
- autoApprove: ON → Design next

## Inventory (slim)
| id | label | controlHint | AC |
|----|-------|-------------|-----|
| hub.planZone1 | planZone1 | Accordion | expand only |
| hub.planEmergency | planEmergency | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| public.keep | /cuc+hotline | — | giữ mở |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-1/dot-xuat` deferred · PH-STD `/web-rmms-ph-plan-z1-sudden`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z1-sudden
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- Live GET: none P1 · Write: none
- cite only: GET maintenance/work-orders · integration/departments|org-units
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → SA/BE
- Leave: zone2–4 · zone1 routine/periodic · planInfo · mock list · map workType (literal emergency = bẫy)
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE: cấm map repair/inspect/emergency
- GAP-PH-ZONE-CODE: chưa mã Khu 1
- GAP-PH-LIST-API: không invent controller
- GAP-PH-DOMAIN-MAP: SA khi Live
- GAP-PH-ROUTE-ALIAS: Design reviewUrl · Dev không mount list P1

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-sudden/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z1-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z1-sudden-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-sudden/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-sudden/STATUS.md
