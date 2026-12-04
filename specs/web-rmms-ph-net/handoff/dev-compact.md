# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-net
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e
writtenAt: 2026-11-14T04:50:00.000Z
taskId: task_a2292506
autoApprove: ON
changeScope: edit_page
mfeStdUrl: http://localhost:9301/web-rmms-ph-net
productRoute: /cuc/mang-luoi
build: yarn build PASS · dotnet build PASS
nextRole: qa

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- Hub: InfoHub net/netSub → /cuc/mang-luoi · bỏ wait · 1 nút only
- Mount: alias /web-rmms-ph-net → /cuc/mang-luoi · GAP-PH-ROUTE-ALIAS closed
- List: Text/Search + ListRow Code/Name/Kind/Class + pager · Live GET road-routes (search+page)
- Detail: Text RO · GET {id} · back list · no write
- Auth: /dang-nhap?next=/cuc/mang-luoi · public /cuc + hotline giữ
- Client: Mobile.Bff :5202 integration/road-routes* only · cấm invent PhNet* · cấm Web BFF · cấm ERP.*
- entity/migration: none · Step 4b skip · BE KEEP
- Errors: dispatchAppToast · cấm native alert
- e2e: queued QA · cấm start:std ở Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.net | net/netSub | Button/Nav | → /cuc/mang-luoi |
| list.search | search | Text/Search | GET list search |
| list.row | Code/Name/Kind/Class | ListRow | RO |
| list.pager | page/pageSize | Pager | query |
| empty/error | Empty+retry | Empty+Button | toast |
| detail.* | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/mang-luoi |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html
- peerStdUrl=http://localhost:9301/web-rmms-ph-net
- productRoute=/cuc/mang-luoi
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- GET mobile-bff/api/v1/integration/road-routes?search&page&pageSize
- GET …/road-routes/search (client RO)
- GET …/road-routes/{id} RO · write OUT
- T-* Dev PASS: HUB MOUNT LIST EMPTY DETAIL AUTH ALERT UX RESP PROD PERM BE-RO
- T-QA-* pending

## UNCLEAR
- none · GAP-PH-ROUTE-ALIAS closed · GAP-PH-DOMAIN-MAP resolved

## Debt
- none blocking · E2E deferred QA

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/implement/web-rmms-ph-net.md
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/task/web-rmms-ph-net.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md
- next: qa · qa/scenarios.md
