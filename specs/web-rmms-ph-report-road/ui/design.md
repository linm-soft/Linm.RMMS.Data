# Design — web-rmms-ph-report-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-road` |
| title | Nhật ký Tuần đường |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_d2047c30`) |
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
| peerStdUrl | `http://localhost:9301/web-rmms-ph-report-road` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-road` |
| mfeStdRoute | `/web-rmms-ph-report-road` (**alias** → product list) |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-duong` · detail `/:id` optional |
| twinHub | `/hoat-dong/bao-cao` · twin list `/hoat-dong/bao-cao/nhat-ky-tuan-duong` nếu hàng có |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Report `report/patrol-log-road` · cite Auth · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-report-road-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-report-road-real-data.md` · §A+§B PASS · Live GET |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T15:40:00.000Z` |
| taskId | `task_d2047c30` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` |
| sourceFormReady | **yes** (Live `patrol-log-road` cite §B · RO only) |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhReportRoad* controller/DTO · POST/PUT/DELETE P1 · giữ `placeholder` / «Chưa có màn hình.» trên hàng `journal` đã wire · đụng sibling period/sudden/stat/chart/`reportInspect` · mock/demo SSOT list · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS bắt · implement map · bare `/nhat-ky` từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-report-road.md` | feature CTX · hash `4c5491f7…` · packKind CTX=`report` → STATUS=`list` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-report-road-{control-hint,real-data}.md` | inventory + §B Live |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live list+search · L-01..L-09 · R-01..R-06 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `rpt-nhat-ky-tuan-duong` (desktop Kind E) · cite Live path only · **cấm** copy chrome |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title LOOKUP `reportJournal`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `ReportHubPage` `/cuc/bao-cao` (+ twin) · hàng `journal` · **giữ** `reportJournal`+`reportJournalSub` · **bỏ** `placeholder` / pending · **Nav** → list |
| List | Live GET `patrol-log-road` · search/`q` · optional `from`/`to`/`routeId` · pager · empty/error toast |
| Detail | `ReportPatrolLogRoadRowDto` RO · back → list · optional |
| Export | `GET …/export` · **P1 optional** (NOTE-EXPORT) |
| Leave | **N/A** dirty (no write) · **cấm** native alert |
| GPS / Map | **không** · peer map **cite only** |
| Out | period/sudden/stat/chart/`reportInspect` · invent PhReportRoad* · write · Kind B · bare `/nhat-ky` từ hub |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/bao-cao` | `ReportHubPage` · hàng `journal` | **bỏ** pending · Nav → `/cuc/bao-cao/nhat-ky-tuan-duong` · `subKey=reportJournalSub` |
| **PH-HUB-TWIN** | `/hoat-dong/bao-cao` | cùng hub | cùng key · Nav twin list nếu hàng có |
| **PH-01** | `/cuc/bao-cao/nhat-ky-tuan-duong` top | back + title | back → hub · title = LOOKUP `reportJournal` |
| **PH-02** | search/filter | Text/Search · Date · routeId opt | query `search`/`q` · `from`/`to` · `routeId` · reload GET |
| **PH-03** | list | ListRow + Pager | day · route · staff · km · content · status |
| **PH-04** | empty/error | Empty + retry | toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/:id` optional |
| **PH-10** | `/cuc/bao-cao/nhat-ky-tuan-duong/:id` | Detail RO | back → list · DTO RO |
| **PH-STD** | `/web-rmms-ph-report-road` | alias | **→ product list** (GAP-PH-ROUTE-ALIAS chốt) |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/bao-cao/nhat-ky-tuan-duong` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/bao-cao) journal [LOOKUP reportJournal+reportJournalSub · drop placeholder] → /cuc/bao-cao/nhat-ky-tuan-duong
PH-HUB-TWIN (/hoat-dong/bao-cao) cùng nút → /hoat-dong/bao-cao/nhat-ky-tuan-duong nếu hàng có
PH-01 back → hub · title reportJournal
PH-02 search/from/to/routeId → GET report/patrol-log-road
PH-03 rows day/route/staff/km/content/status + pager
PH-04 empty / error toast+retry
PH-05 row → /cuc/bao-cao/nhat-ky-tuan-duong/:id (opt)
PH-10 detail RO · back list
PH-STD alias /web-rmms-ph-report-road → mount/redirect product list
PH-AUTH: /dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-duong
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
siblings period/sudden/stat/chart/inspect — Out (1 nút / task)
NOTE-OLD-ROUTE: bare /nhat-ky from hub Out
NOTE-EXPORT: GET …/export optional P1
```

### ROUTE-ALIAS (RESOLVED)

| | |
|--|--|
| Canonical product | `/cuc/bao-cao/nhat-ky-tuan-duong` (+ `/:id` optional) |
| Std alias | `/web-rmms-ph-report-road` → **same list page** (redirect or parallel mount) |
| Twin | `/hoat-dong/bao-cao/nhat-ky-tuan-duong` nếu hub twin có hàng |
| Dev | mount list(+detail) · wire hub Nav · **cấm** để alias = hub-focus stub only · **cấm** bare `/nhat-ky` từ hub |

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.journal | Button/Nav | LOOKUP `reportJournal`/`reportJournalSub` · → `/cuc/bao-cao/nhat-ky-tuan-duong` · **bỏ** placeholder trên hàng đã wire · `subKey=reportJournalSub` |
| hub.twin | Button/Nav | cùng keys · → twin list nếu hàng có |
| hub.siblings | — | period/sudden/stat/chart/`reportInspect` · **Out** · không đụng |

### B — List (PH-01…05)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/bao-cao` |
| pageTitle | Text RO | copy LOOKUP `reportJournal` |
| search | Text/Search | Live `search`/`q` |
| filter.from/to | Date filter | query `from`/`to` · phone compact |
| filter.routeId | Search/Select RO | query `routeId` · Integration road-routes opt |
| list.day | Text RO | `day` / `checkedAt` |
| list.route | Text RO | `route` / `routeName` |
| list.staff | Text RO | `patrolStaff` |
| list.km | Text RO | `locationKm` / `chainageLabel` |
| list.content | Text RO | `weatherAndEvent` / `content` |
| list.status | Text RO | `status` / `statusLabel` |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` optional |
| export | Button opt | GET `…/export` · P1 optional |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | `ReportPatrolLogRoadRowDto` RO fields |
| detailBack | Button/Nav | → list |
| map/gps | — | **không** · peer cite only |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-duong` |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `reportJournal` · `reportJournalSub` · **cấm** hardcode VN mới |
| hub.journal | Nav product list | **remove** placeholder · **giữ** sub LOOKUP · wire `subKey` |
| list.search / from/to / routeId / rows / pager | `GET mobile-bff/api/v1/report/patrol-log-road?from&to&routeId&search&q&page&pageSize` | Live · **cấm** mock SSOT |
| detail.* | same list row / id | RO only · DTO fields |
| export | `GET …/patrol-log-road/export` | optional P1 |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 |
| Map / GPS | — | **OUT** · peer cite only |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-01…05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-report-road` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub wire | Twin hub | List loaded | Empty | Error toast | Search | Detail RO | Auth gate | Public keep
PH-HUB: tile journal focus · reportJournal+Sub · drop placeholder · tap → list
PH-HUB-TWIN: cùng nút · twin list note
PH-01…05: search · from/to · rows day/route/staff/km/content/status · pager · empty/error toast
PH-10: ReportPatrolLogRoadRowDto RO
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent PhReportRoad* · Kind B · write · alert · peer inspect/period/sudden/stat/chart wire · bare /nhat-ky
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| List/search | `GET mobile-bff/api/v1/report/patrol-log-road?from&to&routeId&search&q&page&pageSize` |
| Detail | same list row / id · DTO RO |
| Export (opt) | `GET mobile-bff/api/v1/report/patrol-log-road/export` |
| Hub Nav | client route `/cuc/bao-cao/nhat-ky-tuan-duong` (+ twin) |
| Auth | `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-duong` |
| Map/GPS | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent PhReportRoad*.  
Empty → PH-04 · error/503 → toast in-app · **cấm** `window.alert`.  
DTO: `ReportPatrolLogRoadRowDto` (Id, Day, CheckedAt, Route, RouteName, PatrolStaff, LocationKm, ChainageLabel, WeatherAndEvent, Content, Status, StatusLabel, …).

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
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug `web-rmms-ph-report-road` · Report `patrol-log-road` · Mobile MFE · **cấm** invent controller | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std alias → product `/cuc/bao-cao/nhat-ky-tuan-duong` (+ `/:id`) | Dev mount |
| GAP-PH-MOBILE-BFF | verify proxy `mobile-bff/api/v1/report/**` · **cấm** Web BFF client | SA/Dev |
| NOTE-SUBKEY | wire `subKey=reportJournalSub` · **cấm** hardcode VN | Dev |
| NOTE-EXPORT | export CSV optional P1 · không bắt buộc DoD list | CLOSED Design (opt) |
| NOTE-PEER-INSPECT | Out · **cấm** wire inspect/period/sudden/stat/chart | CLOSED Design |
| NOTE-OLD-ROUTE | bare `/nhat-ky` từ hub Out · product = `/cuc/bao-cao/nhat-ky-tuan-duong` | CLOSED Design |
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

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T15:40:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=yes`
