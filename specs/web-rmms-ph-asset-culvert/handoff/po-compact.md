# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-asset-culvert
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T06:30:00.000Z
contentHash: sha256:90887af7f8d6bca1abfb72d134d6028d71bb0783580c98efc656e699796559f1
sourceFormReady: no
taskId: task_81e50e31
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: edit_page (bác new_page / MFE Asset desktop)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- 1 nút: tile `culvert` / LOOKUP `assetCulvert` «Cống» · **giữ** `data-placeholder="1"` + `placeholder` · **cấm** Nav P1
- Live list: **none P1** · PH-LIST `/cuc/tai-san/cong` deferred · GAP mã asset-types
- twin: PH-HUB-TWIN cùng rule · ≠ ph-net `road-routes`
- write: Out · Auth next= · giữ `/cuc` + `/cuc/duong-day-nong`
- Grid/Report AC: N/A (phone hub)
- open GAP → SA/BE (không block PO)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetCulvert | assetCulvert | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ LOOKUP |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/tai-san` · PH-HUB-TWIN `/hoat-dong/tai-san`
- PH-LIST(+TWIN) deferred · PH-STD `/web-rmms-ph-asset-culvert`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · mfeStdUrl= http://localhost:9301/web-rmms-ph-asset-culvert
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode→API: Placeholder hub · **no** Live GET bind
- nearest cite only: GET integration/asset-types · GET asset/road-assets
- real-data §A+§B: PASS (GAP doc) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## AC / DoD (slim)
- edit_page · 1 nút · giữ placeholder LOOKUP · no Live · no sibling · no mock
- Leave: invent type/controller · ERP.* · Web BFF · native · old routes
- Design next: Phone430 · prototype+reviewUrl hub · cấm fake list

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP
- NOTE-≠-PH-NET · NOTE-SIBLING · NOTE-SCOPE

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-culvert-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-culvert-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-culvert/STATUS.md
