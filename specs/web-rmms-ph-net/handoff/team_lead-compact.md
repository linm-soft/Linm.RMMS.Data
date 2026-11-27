# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-net
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e
writtenAt: 2026-11-14T04:30:00.000Z
taskId: task_acc577ad
autoApprove: ON
team_lead_confirm: approve
route_confirm: /web-rmms-ph-net → /cuc/mang-luoi
nextRole: dev

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- packKind=list · surface phone list RO · DES-GRID/filterBar/CRUD write = N/A
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone ≤430
- be: RMMS.WebService + Mobile.Bff :5202 · Integration road-routes · cấm ERP.* / Web BFF / invent PhNet*
- Hub: InfoHub net/netSub bỏ wait → /cuc/mang-luoi · /hoat-dong no-op
- List: Text/Search + ListRow Code/Name/Kind/Class + pager · Live GET search
- Detail: Text RO · GET {id} · back list · no write P1
- Auth: /dang-nhap?next=/cuc/mang-luoi · public /cuc+hotline giữ
- route_confirm: alias /web-rmms-ph-net → product /cuc/mang-luoi (Dev mount)
- GAP-PH-DOMAIN-MAP resolved SA · Leave dirty N/A · errors toast/useAlert
- next: /agent-dev · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.net | net/netSub | Button/Nav | → /cuc/mang-luoi · bỏ wait |
| list.search | search | Text/Search | GET search Live |
| list.row | Code/Name/Kind/Class | ListRow | RO |
| list.pager | page/pageSize | Pager | query |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |
| detail.* | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/mang-luoi |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg (M2 row1)
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html
- peerStdUrl=http://localhost:9301/web-rmms-ph-net
- productRoute=/cuc/mang-luoi
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: List(+Detail RO) · API-01 GET …/road-routes/search · API-02 GET …/road-routes/{id} · write OUT
- ACTIVE T-*: T-UI-HUB-01 · T-UI-MOUNT-01 · T-UI-LIST-01 · T-UI-EMPTY-01 · T-UI-DETAIL-01 · T-UI-AUTH-01 · T-UI-ALERT-01 · T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-PERM-01 · T-BE-RO-01 · T-QA-LIST-01 · T-QA-TYP-01 · T-QA-TAB-01
- N/A: T-UI-FILTER/CFG/FORM/ACT/LEAVE-dirty · T-BE-CRUD/UISCHEMA · T-QA-CRUD/FILTER* · MAP/GPS
- devSlash: /agent-dev (+ /dev-web-responsive · /dev-ui-review trên T-UI-RESP-01)
- deps: MOUNT→LIST→EMPTY/DETAIL · HUB/AUTH/BE parallel · UX→RESP · QA after Dev

## UNCLEAR
- GAP-PH-ROUTE-ALIAS → Dev mount
- GAP-PH-DOMAIN-MAP = resolved
- NOTE-HOAT-DONG · NOTE-SCOPE CLOSED

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/task/web-rmms-ph-net.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/design.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/be/solution-discovery.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md
- next: dev · implement/web-rmms-ph-net.md
