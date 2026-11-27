# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z4-periodic
packKind: list
role: po
status: confirmed
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T04:25:00.000Z
contentHash: sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676
sourceFormReady: no
changeScope: edit_page
autoApprove: ON

## Decisions
- Goal: 1 nút planZone4×planPeriodic · giữ LOOKUP nhãn + data-placeholder=1 + dòng placeholder
- Live list / Nav / mount /khu-4/dinh-ky: **Out P1**
- Twin hub /hoat-dong/ke-hoach: cùng rule
- Alias STD /web-rmms-ph-plan-z4-periodic = hub review only
- Auth next= · public /cuc + hotline giữ
- Phone ≤430 · cấm native · cấm ERP.* · cấm Web BFF
- Grid AC Live / filterBar Kind B / Report AC: **N/A P1**
- Write POST/PUT/DELETE: Out
- GAP workType/zone/list-api → SA/BE (không block PO)
- Optional Dev: attr focus giống z1–z3 · vẫn cấm Nav

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone4 | planZone4 | Accordion | LOOKUP · expand only |
| hub.planPeriodic | planPeriodic | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB /cuc/ke-hoach · PH-HUB-TWIN /hoat-dong/ke-hoach
- PH-LIST + twin deferred · PH-STD /web-rmms-ph-plan-z4-periodic
- PH-AUTH · PH-PUBLIC /cuc + hotline
- reviewUrl=(Design) · peerStdUrl=http://localhost:9301/web-rmms-ph-plan-z4-periodic
- filterBar Kind B / DES-GRID: N/A

## AC DoD (ids)
- AC1 1 nút zone×kid · AC2 LOOKUP labels · AC3 giữ placeholder
- AC4 no Nav list · AC5 no Live bind · AC6 no sibling
- AC7 auth+public · AC8 phone430 · AC9 alias hub-only · AC10 toast no alert

## API / tasks (ids only)
- FormMode→API: Placeholder hub · no Live GET
- nearest cite only: GET maintenance/work-orders · integration/departments|org-units
- map: none · write: none
- T-*: (TL)

## UNCLEAR / GAP
- GAP-PH-WORKTYPE · GAP-PH-ZONE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP
- GAP-PH-ROUTE-ALIAS · NOTE-MFE-ATTR (optional focus attr)
- NOTE-SIBLING Out · Leave L-LIST/L-API/L-WRITE/L-OLD/L-DEMO

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-periodic-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-periodic-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/STATUS.md
