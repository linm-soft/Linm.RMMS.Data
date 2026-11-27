# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z3-sudden
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T03:50:00.000Z
contentHash: sha256:787be66858da7f14aa9300922f9196c22180d1364231dc797063bd6167b9ee45
sourceFormReady: no
changeScope: edit_page

## Decisions
- packKind=list confirm · changeScope=edit_page (bác new_page / MFE Asset)
- DoD P1: 1 nút planZone3×planEmergency · giữ data-placeholder=1 + LOOKUP placeholder · cấm Nav/list
- Live list: none P1 · PH-LIST /khu-3/dot-xuat deferred
- Grid/DES-GRID/filterBar Kind B: N/A (phone hub)
- Write Out · cấm map workType (emergency literal ≠ tờ) · cấm ERP.* · cấm Web BFF
- Twin hub cùng PlanHubPage nếu hàng có · meta data-feature/focus OK (no Nav)
- Auth next= · public /cuc + hotline giữ · Leave: tap placeholder = no navigate
- autoApprove ON → Design gate; e2eQa queued /agent-qa* only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone3 | planZone3 | Accordion | LOOKUP web-rmms-activity |
| hub.planEmergency | planEmergency | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-3/dot-xuat` deferred · PH-STD `/web-rmms-ph-plan-z3-sudden`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z3-sudden
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · no Live GET bind
- cite only: GET maintenance/work-orders · integration/departments|org-units
- real-data §A+§B: PASS (GAP) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → SA/BE · giữ placeholder
- GAP-PH-ROUTE-ALIAS → Design reviewUrl
- GAP-PH-META-ATTR → Dev meta-only · cấm Nav
- NOTE-SIBLING: zone1/2/4 · z3 routine/periodic · planInfo Out

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-sudden-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/STATUS.md
