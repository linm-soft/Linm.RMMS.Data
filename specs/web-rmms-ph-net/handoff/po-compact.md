# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-net
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T04:13:00.000Z
contentHash: sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e
taskId: task_2e31a3e7
changeScope: edit_page
autoApprove: ON

## Decisions
- changeScope: edit_page · packet new_page+Asset = sai · 1 nút PH-net only
- packKind: list · surface=phone List(+Detail RO) · DES-GRID/Excel/Form AC=N/A · Grid AC=PASS (phone)
- formPattern: Mobile ≤430 · no ERP Modal/Slideout · LOOKUP web-rmms-cuc-public · cấm hardcode VN
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · mfeStdUrl http://localhost:9301/web-rmms-ph-net · product `/cuc/mang-luoi`
- codeCurrent: InfoHubPage + new CucPublic list(+detail)
- be: Linm.RMMS.WebService · Mobile.Bff :5202 mobileApiBase() · Integration road-route · cấm ERP.* · cấm web-bff
- demo: N/A · hash skip · cấm re-scan
- DoD: hub wire net/netSub bỏ wait → `/cuc/mang-luoi` · Live GET search/list/detail RO · auth next= · public `/cuc`+hotline giữ · `/hoat-dong` no-op
- P1 RO only · cấm invent PhNet* · cấm POST/PUT/DELETE · cấm GPS · map cite only
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.net | net/netSub | Button/Nav | → `/cuc/mang-luoi` · bỏ wait |
| list.search | search | Text/Search | Live GET |
| list.row | Code/Name/Kind/Class | ListRow | RO |
| detail | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg (M2 row1)
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-net · product `/cuc/mang-luoi`
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- GET mobile-bff/api/v1/integration/road-routes/search
- GET …/road-routes · GET …/road-routes/{id} RO
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · write P1 OUT
- T-*: (team_lead)

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-HOAT-DONG (accepted) · NOTE-SCOPE (bác new_page)

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-net.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/handoff/data_analy-compact.md
