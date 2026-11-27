# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z4-sudden
packKind: list
role: po
status: confirmed
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T04:42:00.000Z
contentHash: sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e
sourceFormReady: no

## Decisions
- changeScope: edit_page (bác new_page / MFE Asset)
- packKind: list · formPattern: Mobile hub placeholder · N/A Kind B / DES-GRID
- DoD P1: 1 nút planZone4×planEmergency · giữ data-placeholder=1 + «Chưa có màn hình.» · cấm Nav list
- Live list: none P1 · PH-LIST /khu-4/dot-xuat deferred
- API: cấm map workType repair/inspect/emergency · write Out · cấm ERP.* / Web BFF
- Meta-only OK: data-feature + focus planZone4Sudden · cấm siblings
- Auth next= · giữ public /cuc + hotline
- filterBar Kind B: N/A · Report AC: N/A
- next: Design · autoApprove ON · e2e queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone4 | planZone4 | Accordion | LOOKUP web-rmms-activity |
| hub.planEmergency | planEmergency | Placeholder | giữ placeholder · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-4/dot-xuat` deferred · PH-STD `/web-rmms-ph-plan-z4-sudden`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z4-sudden
- filterBar Kind B / DES-GRID: N/A

## AC (ids)
- AC-H1..H6 hub placeholder DoD · AC-A1/A2 auth/public · AC-API1..3 no Live/write
- Grid AC: N/A · Report AC: N/A

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · no Live GET bind
- nearest cite only: GET maintenance/work-orders · integration/departments|org-units
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → SA/BE
- map: none · write: none · T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE: cấm map repair/inspect/emergency
- GAP-PH-ZONE-CODE: chưa mã Khu 4
- GAP-PH-LIST-API: không invent controller
- GAP-PH-DOMAIN-MAP: SA khi Live
- GAP-PH-META-ATTR: Dev meta-only OK
- NOTE-SIBLING: zone1/2/3 / routine / periodic / planInfo Out

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-sudden-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/STATUS.md
