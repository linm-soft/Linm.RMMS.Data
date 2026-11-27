# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-asset-search
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2
writtenAt: 2026-11-14T07:50:00.000Z
taskId: task_1eb5d824

## Decisions
- changeScope: edit_page (bác new_page/MFE Asset) · Mobile List(+Detail RO)
- packKind: list · Grid/filterBar Kind B: N/A · phone max-width 430
- 1 nút hub `/cuc/tai-san` assetSearch · giữ LOOKUP · bỏ placeholder · → `/cuc/tai-san/tra-cuu`
- Twin `/hoat-dong/tai-san` + list twin nếu hàng có · cấm nút anh em
- Live GET mobile-bff/api/v1/asset/road-assets?search&page&pageSize (+ detail RO) · cấm invent AssetSearch* · cấm write P1
- Auth: no token → /dang-nhap?next= · giữ mở /cuc + /cuc/duong-day-nong
- NOTE-STAT: P1 list+search only · chart/stat out
- Labels: useFormOptions web-rmms-activity / LOOKUP assetSearch · cấm hardcode VN
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService Asset · Bff :5202 · cấm ERP.* / Web BFF
- autoApprove ON · e2eQa queued QA only
- open→SA/Design: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetSearch | assetSearch | Button/Nav | → /cuc/tai-san/tra-cuu · drop placeholder |
| list.search | search | Text/Search | Live GET |
| list.row | Code/Type/Route | ListRow | RO + pager |
| detail | DTO RO | Text RO | GET {id} · no GPS write |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- List AC: AC-L01…L13 · Detail AC: AC-D01…D06
- reviewUrl: (Design) · mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-search · product /cuc/tai-san/tra-cuu

## API / tasks (ids only)
- GET …/asset/road-assets?search&page&pageSize
- GET …/asset/road-assets/{id} RO
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA · GAP-PH-ROUTE-ALIAS → Design/Dev

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md
