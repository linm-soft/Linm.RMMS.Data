# Design — web-rmms-ph-report-stat

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-stat` |
| title | Thống kê, tổng hợp |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_1709d461`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone Live List(+KPI RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+KPI RO + assets RO)** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **R-00** list confirm · **R-01** Live PASS · **R-02** export Out · **R-03** sibling cite · **R-04** write Out |
| shared_grid_example | **N/A** (phone) |
| Grid AC | G-01..G-12 hub wire + Live list+KPI+assets · G-09 Kind B **N/A** |
| real_view_parity | **v1** (hub wire + Live list/KPI/assets · **cấm** mock SSOT) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| mfeStdRoute | `/web-rmms-ph-report-stat` (alias review → **product list**) |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/thong-ke` |
| twinHub | `/hoat-dong/bao-cao` · twin list `/hoat-dong/bao-cao/thong-ke` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Report · `ReportQueryController` · Live `GET report/maintenance-summary` · `GET report/assets` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1/report/**` · **cấm** web-bff client |
| controlHint | `specs/_data-analy/features/web-rmms-ph-report-stat-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-report-stat-real-data.md` · §A+§B PASS · `sourceFormReady=yes` · Live cite PASS |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T14:45:00.000Z` |
| taskId | `task_1709d461` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` |
| sourceFormReady | **yes** |

**Cấm:** Dev/BE trước confirm (đã autoApprove design) · ERP.* · invent ReportStat* controller/DTO · POST/PUT/DELETE · mock/fake list SSOT · hardcode VN labels · invent `reportStatSub` · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling period/sudden/chart/journal/inspect · bare legacy activity routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff client · giữ `data-placeholder` trên hàng `stat` đã wire.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-report-stat.md` | feature CTX · hash `b1b0882d…` · CTX packKind=`report` → STATUS=`list` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only · «Thống kê, tổng hợp» |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-report-stat-{control-hint,real-data}.md` | inventory + §B Live |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **bỏ** placeholder `stat` · Live list+KPI |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | period/sudden/chart/journal/inspect cùng hub · **khác scope** · **cấm** đụng |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `ReportHubPage` `/cuc/bao-cao` (+ twin) · tile `stat` / LOOKUP `reportStat` · **bỏ** `data-placeholder` + dòng placeholder · **Nav** → `/cuc/bao-cao/thong-ke` |
| List | Live · KPI strip RO · search(+optional from/to/workType) · summary rows · pager · assets section RO |
| Detail | **Out P1** (row RO only · no edit) |
| Leave | **N/A** dirty (no write) · empty/error toast retry · **cấm** native alert |
| GPS / Map | **không** · peer `/ban-do` cite only |
| Out | hàng period/sudden/chart/journal/inspect · invent ReportStat* · write APIs · mock list |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/bao-cao` | `ReportHubPage` · tile `stat`/`reportStat` | **bỏ** placeholder · **Nav** → list |
| **PH-HUB-TWIN** | `/hoat-dong/bao-cao` | cùng `ReportHubPage` | cùng wire nếu hàng có |
| **PH-01** | `/cuc/bao-cao/thong-ke` top | back → hub · title = LOOKUP `reportStat` | mount list |
| **PH-02** | KPI strip | 6 KPI RO từ `Kpis` | Total/New/InProgress/Done/Cancelled/Emergency |
| **PH-03** | search/filter | Text/Search · optional date/workType | reload GET · **không** Kind B |
| **PH-04** | list summary | ListRow + pager | Live maintenance-summary Items |
| **PH-05** | assets section | ListRow RO | Live `GET report/assets` |
| **PH-06** | empty/error | Empty + retry | toast · **cấm** alert |
| **PH-STD** | `/web-rmms-ph-report-stat` | alias review | → **product list** |
| **PH-AUTH** | `/dang-nhap?next=/cuc/bao-cao/thong-ke` | Navigate | chưa token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/bao-cao) tile stat [LOOKUP reportStat · bỏ placeholder · Nav → /cuc/bao-cao/thong-ke]
PH-HUB-TWIN (/hoat-dong/bao-cao) cùng 1 nút nếu hàng có · cùng wire
PH-01..PH-06 list Live: top · KPI · search · summary rows+pager · assets · empty/error
PH-STD alias /web-rmms-ph-report-stat → product list /cuc/bao-cao/thong-ke
PH-AUTH: /dang-nhap?next=/cuc/bao-cao/thong-ke
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling period/sudden/chart/journal/inspect — Out (1 nút / task)
NOTE-OLD-ROUTE: bare legacy activity routes from hub Out
NOTE-SUBKEY: no reportStatSub · title = reportStat only
```

### ROUTE-ALIAS (RESOLVED — product list)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/bao-cao` · list `/cuc/bao-cao/thong-ke` (+ twin) |
| Std alias | `/web-rmms-ph-report-stat` → **product list** (review = list+KPI) |
| Twin | hub twin wire nếu tile có · twin list `/hoat-dong/bao-cao/thong-ke` |
| Dev | mount list · wire Nav trên `stat` · alias redirect/mount song song OK |

## 3. Control inventory (A–D) · cite controlHint

> Phone Live list — **không** DES-GRID A–D Kind B. Zones = content inventory. Report = R-00..R-04.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.stat | Button/Nav | LOOKUP `reportStat` · tile `stat` · **bỏ** `data-placeholder` · Nav → `/cuc/bao-cao/thong-ke` |
| hub.placeholder | — | LOOKUP `placeholder` · **remove** on wired `stat` only |
| hub.twin | Button/Nav | cùng wire nếu tile có |
| hub.period / sudden / chart / journal / inspect | — | sibling · **OUT** · **cấm** đụng |

### B — List + KPI + assets (PH-01..PH-06)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/bao-cao` |
| pageTitle | Text RO | copy `reportStat` |
| kpi.* | Text RO | `Kpis.*Count` ×6 |
| search | Text/Search | query `search`/`q` |
| filter.from/to | Date filter | optional · phone compact · **không** Kind B |
| filter.workType | Text/Select RO | optional query |
| list.row | ListRow | Code · Title · Day · Route · WorkTypeLabel · StatusLabel · TeamName · ProgressPercent |
| list.pager | Pager | `page`/`pageSize` |
| assets.row | ListRow | Route · Item · Qty · Unit · Condition · UpdatedAt |
| emptyState | Empty | LOOKUP / feature catalog |
| errorRetry | Button | reload GET · toast |

### C — Detail — Out P1

| id | controlHint | note |
|----|-------------|------|
| detail.* | — | **Out** (no write form) |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/bao-cao/thong-ke` |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | key `reportStat` · **cấm** hardcode VN mới · **cấm** invent `reportStatSub` |
| hub.stat | Nav → list | **bỏ** placeholder trên hàng đã wire |
| hub.placeholder | remove | wired `stat` only |
| kpi.* | `GET …/maintenance-summary` → `Kpis` | RO |
| list.* | summary `Items` | Live · pager |
| assets.* | `GET …/report/assets` | RO section |
| search/from/to/workType | query params | reload GET |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 · **cấm** invent ReportStat* |
| Export | cite only | P1 **không** bắt buộc |

> `sourceFormReady=yes` · Live paths PASS (analy) · Design chốt control-map + zones · Progress BE+UI tick board = trước Dev (không auto).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-01..PH-06 · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-report-stat` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | List(KPI+search+rows+assets) | Empty/Error | STD alias | Auth | Public
PH-HUB/TWIN: ReportHub · tile stat focus · reportStat · bỏ placeholder · tap → list
sibling period/sudden/chart/journal/inspect: visible Out (dim) · cấm wire
PH-01..05: Live-shape rows (illustrative) · KPI 6 · search · assets · cấm mock SSOT in app
PH-06: empty + retry toast
PH-STD: alias → product list
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent ReportStat* · Kind B · write · alert · sibling wire · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Summary + KPI | `GET mobile-bff/api/v1/report/maintenance-summary` |
| Assets | `GET mobile-bff/api/v1/report/assets` |
| Query summary | `type` · `workType` · `routeId` · `teamId` · `from` · `to` · `search` · `q` · `page` · `pageSize` |
| Query assets | `type` · `routeId` · `status` · `from` · `to` · `search` · `period` · … · `page` · `pageSize` |
| Web BFF cite | peer paths · **cấm** client MFE Mobile |
| DOMAIN-MAP cite | Report · **GAP** slug `web-rmms-ph-report-stat` |
| Hub Nav | `stat` → `/cuc/bao-cao/thong-ke` |
| Auth | `/dang-nhap?next=/cuc/bao-cao/thong-ke` |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent ReportStat*.

## 7. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **N/A** (no write) |
| DES-GRID / filter-bar | **N/A** phone list |
| DES-RPT R-00..R-04 | **PASS** (R-02 export Out · R-04 write Out) |
| real_view_parity | **v1** |
| ROUTE-ALIAS chốt | **PASS** (alias → product list) |
| 1 nút · bỏ placeholder · Nav · Live list+KPI+assets | **PASS** |
| Grid G-01..G-12 | **PASS** · G-09 Kind B **N/A** |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug Report · cite `maintenance-summary` + `assets` · Mobile MFE · **cấm** invent | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std `/web-rmms-ph-report-stat` → product list | Dev mount/redirect |
| GAP-PH-MOBILE-BFF | verify proxy `mobile-bff/api/v1/report/**` · **cấm** Web BFF client | SA/Dev |
| NOTE-PEER-SIBLING | Out · **cấm** đụng period/sudden/chart/journal/inspect | CLOSED Design |
| NOTE-SUBKEY | LOOKUP không `reportStatSub` · title = `reportStat` | CLOSED Design |
| NOTE-OLD-ROUTE | bare legacy activity routes từ hub Out | CLOSED Design |
| NOTE-SCOPE / NOTE-PACKKIND | edit_page · packKind=`list` confirmed | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| Live bind | cite real-data §B · `sourceFormReady=yes` · Design chốt map · Progress BE+UI tick = user trước Dev |
| handoff | SA · zone ids · control-map · real_view_parity v1 · Live GET paths · **cấm** paste HTML |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T14:45:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=yes`
