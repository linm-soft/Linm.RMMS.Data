# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z3-routine
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T03:00:00.000Z
contentHash: sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb
sourceFormReady: no
changeScope: edit_page
autoApprove: ON

## Decisions
- edit_page · Mobile hub placeholder · bác new_page/Asset
- 1 nút: planZone3 × planRoutine · giữ data-placeholder=1 + LOOKUP + «Chưa có màn hình.»
- Live list / Nav / PH-LIST: Out P1 · sourceFormReady=no
- Grid AC / Kind B / DES-GRID: N/A phone hub · list deferred
- Write / ERP.* / Web BFF / native / mock list / map workType: Out
- Auth next= · public /cuc + hotline giữ
- GAP → SA/BE · Design: phone430 · PH-* · reviewUrl · cấm fake list

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone3 | planZone3 | Accordion | LOOKUP · expand only |
| hub.planRoutine | planRoutine | Placeholder | giữ placeholder · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-3/bao-duong` deferred · PH-STD `/web-rmms-ph-plan-z3-routine`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z3-routine
- filterBar Kind B / DES-GRID: N/A

## Grid AC
- packKind=list · P1 = hub-only placeholder · list columns/bind = N/A deferred
- cấm mock rows · cấm Kind B trên hub

## Leave / DoD
- L1–L7 PASS · handoff Design
- cấm implement · cấm e2e / start:std ở PO

## UNCLEAR (carry)
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP / ROUTE-ALIAS
- NOTE-SCOPE edit_page · NOTE-SIBLING Out · NOTE-MFE-ATTR optional focus

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-routine-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-routine-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/STATUS.md
