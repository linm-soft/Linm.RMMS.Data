# Design — web-rmms-ph-report-inspect

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-inspect` |
| title | Nhật ký Tuần kiểm |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_b334d52d`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop · CTX `report` = note |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **không** ERP Modal/Slideout Kind B · **không** write P1 · master = no demo |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | phone list RO Live · cite PO **R-01..R-06** · **≠** desktop Kind E chrome |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone list · Kind B **N/A** · Leave **N/A** dirty · cite PO **L-01..L-09** |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-report-inspect` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-inspect` |
| mfeStdRoute | `/web-rmms-ph-report-inspect` (**alias** → product list) |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-kiem` · detail `/:id` optional |
| twinHub | `/hoat-dong/bao-cao` · twin list `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` nếu hàng có |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Report `report/patrol-log-inspect` · cite Auth · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-report-inspect-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-report-inspect-real-data.md` · §A+§B PASS · Live GET |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T16:00:00.000Z` |
| taskId | `task_b334d52d` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.8` |
| versionGate | `ok` |
| contentHash | `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` |
| sourceFormReady | **yes** (Live `patrol-log-inspect` cite §B · RO only · InspectionLogBook/InspectionEntry) |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhReportInspect* controller/DTO · POST/PUT/DELETE P1 · giữ `placeholder` / «Chưa có màn hình.» trên hàng `inspect` đã wire · đụng sibling period/sudden/stat/chart/`reportJournal` · mock/demo SSOT list · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS bắt · implement map · bare `/nhat-ky` `/tuan-kiem` từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-report-inspect.md` | feature CTX · hash `7445069d…` · packKind CTX=`report` → STATUS=`list` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-report-inspect-{control-hint,real-data}.md` | inventory + §B Live |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live list+search · L-01..L-09 · R-01..R-06 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `rpt-nhat-ky-tuan-kiem` (desktop Kind E) · cite Live path only · **cấm** copy chrome |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title LOOKUP `reportInspect`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `ReportHubPage` `/cuc/bao-cao` (+ twin) · hàng `inspect` · **giữ** `reportInspect`+`reportInspectSub` · **bỏ** `placeholder` / pending · **Nav** → list |
| List | Live GET `patrol-log-inspect` · search/`q` · optional `from`/`to`/`routeId` · pager · empty/error toast |
| Detail | `ReportPatrolLogInspectRowDto` RO · back → list · optional |
| Export | `GET …/export` · **P1 optional** (NOTE-EXPORT) |
| Leave | **N/A** dirty (no write) · **cấm** native alert |
| GPS / Map | **không** · peer map **cite only** |
| Out | period/sudden/stat/chart/`reportJournal` · invent PhReportInspect* · write · Kind B · bare `/nhat-ky` `/tuan-kiem` từ hub |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/bao-cao` | `ReportHubPage` · hàng `inspect` | **bỏ** pending · Nav → `/cuc/bao-cao/nhat-ky-tuan-kiem` · `subKey=reportInspectSub` |
| **PH-HUB-TWIN** | `/hoat-dong/bao-cao` | cùng hub | cùng key · Nav twin list nếu hàng có |
| **PH-01** | `/cuc/bao-cao/nhat-ky-tuan-kiem` top | back + title | back → hub · title = LOOKUP `reportInspect` |
| **PH-02** | search/filter | Text/Search · Date · routeId opt | query `search`/`q` · `from`/`to` · `routeId` · reload GET |
| **PH-03** | list | ListRow + Pager | day · route · staff · km · workItem · condition · status |
| **PH-04** | empty/error | Empty + retry | toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/:id` optional |
| **PH-10** | `/cuc/bao-cao/nhat-ky-tuan-kiem/:id` | Detail RO | back → list · DTO RO |
| **PH-STD** | `/web-rmms-ph-report-inspect` | alias | **→ product list** (GAP-PH-ROUTE-ALIAS chốt) |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/bao-cao/nhat-ky-tuan-kiem` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/bao-cao) inspect [LOOKUP reportInspect+reportInspectSub · drop placeholder] → /cuc/bao-cao/nhat-ky-tuan-kiem
PH-HUB-TWIN (/hoat-dong/bao-cao) cùng nút → /hoat-dong/bao-cao/nhat-ky-tuan-kiem nếu hàng có
PH-01 back → hub · title reportInspect
PH-02 search/from/to/routeId → GET report/patrol-log-inspect
PH-03 rows day/route/staff/km/workItem/condition/status + pager
PH-04 empty / error toast+retry
PH-05 row → /cuc/bao-cao/nhat-ky-tuan-kiem/:id (opt)
PH-10 detail RO · back list
PH-STD alias /web-rmms-ph-report-inspect → mount/redirect product list
PH-AUTH: /dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-kiem
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
siblings period/sudden/stat/chart/journal — Out (1 nút / task)
NOTE-OLD-ROUTE: bare /nhat-ky /tuan-kiem from hub Out
NOTE-EXPORT: GET …/export optional P1
```

### ROUTE-ALIAS (RESOLVED)

| | |
|--|--|
| Canonical product | `/cuc/bao-cao/nhat-ky-tuan-kiem` (+ `/:id` optional) |
| Std alias | `/web-rmms-ph-report-inspect` → **same list page** (redirect or parallel mount) |
| Twin | `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` nếu hub twin có hàng |
| Dev | mount list(+detail) · wire hub Nav · **cấm** để alias = hub-focus stub only · **cấm** bare `/nhat-ky` `/tuan-kiem` từ hub |

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.inspect | Button/Nav | LOOKUP `reportInspect`/`reportInspectSub` · → `/cuc/bao-cao/nhat-ky-tuan-kiem` · **bỏ** placeholder trên hàng đã wire · `subKey=reportInspectSub` |
| hub.twin | Button/Nav | cùng keys · → twin list nếu hàng có |
| hub.siblings | — | period/sudden/stat/chart/`reportJournal` · **Out** · không đụng |

### B — List (PH-01…05)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/bao-cao` |
| pageTitle | Text RO | copy LOOKUP `reportInspect` |
| search | Text/Search | Live `search`/`q` |
| filter.from/to | Date filter | query `from`/`to` · phone compact |
| filter.routeId | Search/Select RO | query `routeId` · Integration road-routes opt |
| list.day | Text RO | `day` / `inspectedAt` |
| list.route | Text RO | `route` / `routeName` |
| list.staff | Text RO | `inspectorStaff` |
| list.km | Text RO | `kmFrom`–`kmTo` / `chainageLabel` |
| list.position | Text RO | `position` |
| list.workItem | Text RO | `workItemProposal` |
| list.condition | Text RO | `conditionDetail` / `content` |
| list.status | Text RO | `status` / `statusLabel` |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` optional |
| export | Button opt | GET `…/export` · P1 optional |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | `ReportPatrolLogInspectRowDto` RO fields (Id, BookId, BookNo, EntryId, Day, InspectedAt, Route, InspectorStaff, KmFrom, KmTo, Position, WorkItemProposal, ConditionDetail, EstimatedQty, InspectorOpinion, ReceiverNote, RequiredAction, DueAt, DoneQty, DoneQuality, DoneAt, Status, StatusLabel, EntryKind, RouteName, ChainageLabel, Content, PhotoIds, Photos, …) |
| detailBack | Button/Nav | → list |
| map/gps | — | **không** · peer cite only |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-kiem` |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `reportInspect` · `reportInspectSub` · **cấm** hardcode VN mới |
| hub.inspect | Nav product list | **remove** placeholder · **giữ** sub LOOKUP · wire `subKey` |
| list.search / from/to / routeId / rows / pager | `GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize` | Live · **cấm** mock SSOT |
| detail.* | same list row / id | RO only · DTO fields |
| export | `GET …/patrol-log-inspect/export` | optional P1 |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 |
| Map / GPS | — | **OUT** · peer cite only |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-01…05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-report-inspect` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub wire | Twin hub | List loaded | Empty | Error toast | Search | Detail RO | Auth gate | Public keep
PH-HUB: tile inspect focus · reportInspect+Sub · drop placeholder · tap → list
PH-HUB-TWIN: cùng nút · twin list note
PH-01…05: search · from/to · rows day/route/staff/km/workItem/condition/status · pager · empty/error toast
PH-10: ReportPatrolLogInspectRowDto RO
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent PhReportInspect* · Kind B · write · alert · peer journal/period/sudden/stat/chart wire · bare /nhat-ky /tuan-kiem
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| List/search | `GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize` |
| Detail | same list row / id · DTO RO |
| Export (opt) | `GET mobile-bff/api/v1/report/patrol-log-inspect/export` |
| Hub Nav | client route `/cuc/bao-cao/nhat-ky-tuan-kiem` (+ twin) |
| Auth | `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-kiem` |
| Map/GPS | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent PhReportInspect*.  
Empty → PH-04 · error/503 → toast in-app · **cấm** `window.alert`.  
DTO: `ReportPatrolLogInspectRowDto` (Id, BookId, BookNo, EntryId, Day, InspectedAt, Route, InspectorStaffId, InspectorStaff, KmFrom, KmTo, Position, WorkItemProposal, ConditionDetail, EstimatedQty, InspectorOpinion, ReceiverNote, RequiredAction, DueAt, DoneQty, DoneQuality, DoneAt, Status, StatusLabel, EntryKind, RouteName, ChainageLabel, Content, PhotoIds, Photos).

## 7. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **N/A** (no write) |
| DES-GRID / filter-bar | **N/A** phone list |
| DES-RPT / Report AC R-01..R-06 | **PASS** (phone list RO Live · cite PO · ≠ Kind E) |
| List AC L-01..L-09 surface | **PASS** (cite PO) |
| real_view_parity | **v1** |
| ROUTE-ALIAS chốt | **PASS** (alias → product list) |
| 1 nút · drop placeholder · giữ Sub · Live RO | **PASS** |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug `web-rmms-ph-report-inspect` · Report `patrol-log-inspect` · Mobile MFE · **cấm** invent controller | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std alias → product `/cuc/bao-cao/nhat-ky-tuan-kiem` (+ `/:id`) | Dev mount |
| GAP-PH-MOBILE-BFF | verify proxy `mobile-bff/api/v1/report/**` · **cấm** Web BFF client | SA/Dev |
| NOTE-SUBKEY | wire `subKey=reportInspectSub` · **cấm** hardcode VN | Dev |
| NOTE-EXPORT | export CSV optional P1 · không bắt buộc DoD list | CLOSED Design (opt) |
| NOTE-PEER-JOURNAL | Out · **cấm** wire journal/period/sudden/stat/chart | CLOSED Design |
| NOTE-OLD-ROUTE | bare `/nhat-ky` `/tuan-kiem` từ hub Out · product = `/cuc/bao-cao/nhat-ky-tuan-kiem` | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |
| NOTE-PACKKIND | CTX report → STATUS list | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · Live bind · real_view_parity v1 · **cấm** paste HTML |
| Repo confirm BE+UI | Progress board user tick trước Dev (**không** auto) |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` · `rulesVersion=2026.11.14.8` · `updatedAt=2026-11-14T16:00:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=yes`
