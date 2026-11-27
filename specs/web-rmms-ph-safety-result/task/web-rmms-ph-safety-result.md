# Team lead — Task — web-rmms-ph-safety-result

> Status: **confirmed** · writtenAt `2026-11-14T13:20:00.000Z` · task `task_ba44ae25`  
> Pack: `list` · changeScope=`edit_page` · formPattern=`Mobile hub placeholder` · autoApprove=ON · e2eQa=queued QA

| | |
|--|--|
| Feature | `web-rmms-ph-safety-result` |
| Title | Kết quả xử lý ATGT (hub placeholder) |
| Role | `team_lead` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** / Web BFF |
| productHub | `/cuc/atgt` · twin `/hoat-dong/atgt` |
| mfeStdRoute | `/web-rmms-ph-safety-result` → hub-focus (stub · **không** mount `/ket-qua`) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-result` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/ui/prototype/index.html` |
| sourceFormReady | `no` · Live P1 **none** |

## Scope

- **edit_page** Mobile ≤430 · hub-only placeholder DoD · PH-LIST `/cuc/atgt/ket-qua` (+ twin) **deferred** (GAP-PH-SAFETY-RESULT-API)
- 1 nút: hub `/cuc/atgt` (+ twin nếu hàng) row `result` · LOOKUP `safetyResult`+`safetyResultSub`+`placeholder`
- **Giữ** `data-placeholder=1` · «Chưa có màn hình.» · **cấm** Nav / mount `/ket-qua` · **cấm** bind incidents-as-ATGT-result · **cấm** invent `SafetyResult*` · **cấm** POST/PUT/DELETE
- Auth: chưa token → `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Kind B filterBar / DES-GRID / GPS / map / write / sibling `report`: **Out / N/A**
- Labels: `useFormOptions` web-rmms-activity / LOOKUP_STATIC · **cấm** hardcode VN
- NOTE-MFE-ROW-MISSING → Dev P1: add hub row `result` nếu thiếu + optional focus map trên alias

## route_confirm

| Field | Value |
|-------|-------|
| action | hub_focus_stub |
| mfeStdRoute | `/web-rmms-ph-safety-result` |
| productRoute | `/cuc/atgt` (hub focus · **không** list) |
| twin (if row) | `/hoat-dong/atgt` (cùng SafetyHubPage) |
| list | `/cuc/atgt/ket-qua` · twin list — **deferred** P1 |
| note | GAP-PH-ROUTE-ALIAS CLOSED Design (hub-focus) · Dev wire alias → hub + optional focus row `result` · **cấm** redirect/mount list |

## FormMode ↔ API (carry SA)

| Zone | Mode | API |
|------|------|-----|
| PH-HUB / PH-HUB-TWIN | Placeholder | — · **giữ** placeholder · **cấm** Nav |
| PH-STD | hub-focus alias | — · stub → hub · no list |
| PH-LIST / twin | — | **deferred** · Live none P1 |
| PH-AUTH | Navigate | session / dang-nhap `next=` |
| cite only | — | GET `incident/incidents` · peers field-reflect/incident · **≠** ATGT-result |
| Create/Edit write | — | **none** · entity/migration **none** · Step 4b skip |

## T-* assignment (Dev)

| id | title | deps | DoD / AC | notes |
|----|-------|------|----------|-------|
| T-HUB | Ensure hub row `result` placeholder | — | HUB-01..04 · LOOKUP safetyResult+Sub+placeholder · `data-placeholder=1` · «Chưa có màn hình.» · **cấm** Nav | PH-HUB · NOTE-MFE-ROW-MISSING · twin PH-HUB-TWIN nếu hàng · **cấm** sibling `report` |
| T-STD | Alias hub-focus | T-HUB | `/web-rmms-ph-safety-result` → hub `/cuc/atgt` (+ optional focus row) · **cấm** mount `/ket-qua` | PH-STD · GAP-PH-ROUTE-ALIAS Dev |
| T-AUTH | Auth gate next= | T-STD | AUTH-01..02 · chưa token → `/dang-nhap?next=` · giữ public `/cuc`+hotline | PH-AUTH · PH-PUBLIC |
| T-LABEL | Labels LOOKUP / useFormOptions | T-HUB | web-rmms-activity · safetyResult+Sub+placeholder · cấm hardcode VN | hub chrome |
| T-NEG | Negative / Leave | T-HUB | no invent SafetyResult* · no Live bind incidents-as-result · no Nav list · no write · no report sibling · no Kind B · no ERP.*/Web BFF · no bare legacy activity from hub | Leave PO/Design/SA |
| T-PARITY | Prototype parity | T-STD | zones PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · phone ≤430 · reviewUrl | Design RPT-05 · list zones N/A deferred |

## Leave (Dev must NOT)

- invent `SafetyResult*` entity/API / mock SSOT Live
- bind `GET incident/incidents` as ATGT kết quả xử lý
- Nav / mount / redirect to `/cuc/atgt/ket-qua` (+ twin list) P1
- POST/PUT/DELETE any safety-result P1
- ERP.* / Web BFF client
- sibling hub `report` / bare legacy activity routes from hub
- Kind B LinErpListFilterBar / GPS / map / write
- `alert()` / fake list UI when placeholder DoD

## Prior artifacts (abs)

- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-real-data.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/be/solution-discovery.md`
- compact prior: `handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md` (slug → incident · Live deferred)

## Handoff next

- nextRole: `dev` · implement `specs/web-rmms-ph-safety-result/implement/web-rmms-ph-safety-result.md`
- e2eQa: queued → `/agent-qa*` only · **cấm** e2e / start:std ở Dev/TL
- compact: `handoff/team_lead-compact.md`

## Notes

- changeScope=`edit_page` (reject packet new_page+Asset cwd)
- GAP-PH-DOMAIN-MAP = CLOSED (Incident ownership) · GAP-PH-ROUTE-ALIAS = hub-focus CLOSED Design
- GAP-PH-SAFETY-RESULT-API = open non-blocking P1 placeholder · BE/SA re-pass trước Live
- NOTE-MFE-ROW-MISSING → Dev · peer/old/scope notes CLOSED prior
- TZ=n/a · XCO=n/a · SHARE=n/a (P1) · API mới=none · migration=skip · Step 4b skip
