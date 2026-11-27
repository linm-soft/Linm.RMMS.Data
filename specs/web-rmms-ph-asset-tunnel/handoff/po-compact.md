# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-asset-tunnel
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T06:10:00.000Z
contentHash: sha256:fd468497e5a6e25afa78b3fb9dff4bb12055d07e5a482130b016da49c52f8450
sourceFormReady: no
taskId: task_aa9273ef
changeScope: edit_page

## Decisions
- 1 nút Hầm: tile `tunnel` / LOOKUP `assetTunnel` · **giữ** `data-placeholder="1"` + `placeholder`
- Live list **none P1** · PH-LIST `/cuc/tai-san/ham` deferred · cấm Nav / mock / gán mã loại
- formPattern: Mobile hub placeholder · N/A Kind B / DES-GRID
- mfe Mobile Activity · bff :5202 · cấm ERP.* · Web BFF · native · write
- bác packet new_page/MFE Asset → edit_page
- ≠ ph-net `road-routes` · cấm sibling tiles
- Auth next= · giữ `/cuc` + `/cuc/duong-day-nong`
- GAP type/list/DOMAIN-MAP → SA/BE (không block PO)
- autoApprove ON → Design next

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetTunnel | assetTunnel | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/tai-san` · PH-HUB-TWIN `/hoat-dong/tai-san`
- PH-LIST `/cuc/tai-san/ham` deferred · PH-STD `/web-rmms-ph-asset-tunnel`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · mfeStdUrl= http://localhost:9301/web-rmms-ph-asset-tunnel
- filterBar Kind B / DES-GRID: N/A

## AC (ids)
- AC-P1..P8 placeholder DoD PASS criteria in requirement
- Grid/Live list AC: Out P1

## API / tasks (ids only)
- FormMode→API: Placeholder hub · no Live GET
- nearest cite: GET integration/asset-types · GET asset/road-assets
- real-data §A+§B reuse · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP
- NOTE-≠-PH-NET · NOTE-SIBLING · NOTE-SCOPE · NOTE-RAG-KEY

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-tunnel/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-tunnel-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-tunnel-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-tunnel/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-tunnel/STATUS.md
