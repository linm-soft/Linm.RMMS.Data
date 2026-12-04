# Design — web-rmms-ph-report-chart

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-chart` |
| title | Biểu đồ, phân tích |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_85e745d1`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · CTX `dashboard` = NOTE only |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write · master = no demo |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **R-00** hub entry PASS · **R-01** Live chart **N/A/GAP** · **R-02** export Out · **R-03** sibling cite · **R-04** write Out |
| shared_grid_example | **N/A** (phone) |
| Grid AC | G-01 hub entry · G-09 Kind B **N/A** · Live chart G-* **N/A** |
| real_view_parity | **v1** (hub-only placeholder · **cấm** mock chart/list SSOT · **cấm** hardcode số) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-report-chart` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-chart` |
| mfeStdRoute | `/web-rmms-ph-report-chart` (alias review → **hub-focus stub**) |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/bieu-do` **deferred** |
| twinHub | `/hoat-dong/bao-cao` · twin list `/hoat-dong/bao-cao/bieu-do` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Report · **không** path biểu đồ · peer cite `GET report/maintenance-summary` (+ optional `report/assets`) · **cấm ERP.*** · **cấm** invent ChartReport* |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff client · **cấm** Live bind chart P1 |
| controlHint | `specs/_data-analy/features/web-rmms-ph-report-chart-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-report-chart-real-data.md` · §A+§B GAP PASS · Live **none P1** · `sourceFormReady=no` |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T15:10:00.000Z` |
| taskId | `task_85e745d1` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` |
| sourceFormReady | **no** |

**Cấm:** Dev/BE trước confirm (đã autoApprove design) · ERP.* · invent ChartReport* · POST/PUT/DELETE · mock chart/list SSOT · hardcode VN/số · invent `reportChartSub` · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map/chart engine · đụng sibling period/sudden/stat/journal/inspect · bare legacy activity routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android · web-bff client · **bỏ** `data-placeholder` trên `chart` · Nav → `/bieu-do` · bind `maintenance-summary`/`assets` như biểu đồ.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-report-chart.md` | feature CTX · hash `221dd898…` · CTX packKind=`dashboard` → STATUS=`list` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only · «Biểu đồ, phân tích» |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-report-chart-{control-hint,real-data}.md` | inventory + §B none P1 |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder `chart` · DoD hub-only |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | period/sudden/stat/journal/inspect cùng hub · **khác scope** · **cấm** đụng · peer Live = report-stat |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `ReportHubPage` `/cuc/bao-cao` (+ twin) · tile `chart` / LOOKUP `reportChart` · **giữ** `data-placeholder="1"` + dòng LOOKUP `placeholder` · **cấm** Nav |
| List / chart | **Out P1** — deferred `/cuc/bao-cao/bieu-do` (+ twin) · chờ API biểu đồ |
| Detail | **Out** |
| Leave | **N/A** dirty (no write) · **cấm** native alert |
| GPS / Map / chart engine | **không** · peer map cite only · **cấm** mount chart lib / series |
| Out | hàng period/sudden/stat/journal/inspect · invent ChartReport* · write APIs · mock chart · bind summary như biểu đồ |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/bao-cao` | `ReportHubPage` · tile `chart`/`reportChart` | **giữ** placeholder · **cấm** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/bao-cao` | cùng `ReportHubPage` | cùng 1 nút nếu hàng có · cùng giữ placeholder |
| **PH-LIST** | `/cuc/bao-cao/bieu-do` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/bao-cao/bieu-do` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-report-chart` | alias review | → **hub-focus stub** (không product list) |
| **PH-AUTH** | `/dang-nhap?next=/cuc/bao-cao` | Navigate | chưa token vào hub báo cáo |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/bao-cao) tile chart [LOOKUP reportChart · giữ data-placeholder=1 · giữ placeholder «Chưa có màn hình.» · cấm Nav]
PH-HUB-TWIN (/hoat-dong/bao-cao) cùng 1 nút nếu hàng có · cùng giữ placeholder
PH-LIST / PH-LIST-TWIN deferred — chờ GAP-PH-REPORT-CHART-API
PH-STD alias /web-rmms-ph-report-chart → hub-focus stub (không mount /bieu-do)
PH-AUTH: /dang-nhap?next=/cuc/bao-cao
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling period/sudden/stat/journal/inspect — Out (1 nút / task)
NOTE-OLD-ROUTE: bare legacy activity routes from hub Out
NOTE-SUBKEY: no reportChartSub · dòng phụ = placeholder only
```

### ROUTE-ALIAS (hub-focus · list deferred)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/bao-cao` (+ twin) · **không** list |
| Std alias | `/web-rmms-ph-report-chart` → **hub-focus** review stub |
| Twin | hub twin giữ placeholder nếu tile có · twin list **deferred** |
| Dev | **không** mount `/bieu-do` · **không** wire Nav trên `chart` · alias = hub stub OK |

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory. Report = R-00..R-04.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.chart | Placeholder | LOOKUP `reportChart` · tile `chart` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.twin | Placeholder | cùng giữ nếu hàng có |
| hub.period / sudden / stat / journal / inspect | — | sibling · **OUT** · **cấm** đụng |

### B — List / chart (PH-LIST · PH-LIST-TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* / chart.* | — | **N/A P1** · chờ API biểu đồ · **cấm** mock series |

### C — Detail — Out P1

| id | controlHint | note |
|----|-------------|------|
| detail.* | — | **Out** (no write form) |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/bao-cao` khi surface cần token |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | key `reportChart` + `placeholder` · **cấm** hardcode VN mới · **cấm** invent `reportChartSub` |
| hub.chart | **none** Live | **giữ** `data-placeholder="1"` · **cấm** Nav |
| hub.placeholder | LOOKUP `placeholder` | **giữ** dòng phụ |
| list.* / chart.* | — | **none P1** · `sourceFormReady=no` |
| Peer cite only | `GET …/maintenance-summary` · `GET …/report/assets` | **≠** biểu đồ · peer Live = report-stat · **cấm** bind như chart |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 · **cấm** invent ChartReport* |
| Export / chart engine | — | **Out** P1 |

> `sourceFormReady=no` · Live chart **none** · Design chốt control-map + zones hub-only · Progress BE+UI tick board = trước Dev (không auto) · user confirm khi có Live `sourceKind=web` sau này.

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-report-chart` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | Deferred list note | STD alias | Auth | Public
PH-HUB/TWIN: ReportHub · tile chart focus · reportChart · data-placeholder=1 · «Chưa có màn hình.» · tap = no Nav
sibling period/sudden/stat/journal/inspect: visible Out (dim) · cấm wire
PH-LIST: deferred panel — GAP API · cấm fake chart numbers
PH-STD: alias → hub-focus stub
PH-AUTH / PH-PUBLIC: next=/cuc/bao-cao · keep /cuc+hotline
cấm: invent ChartReport* · Kind B · write · alert · sibling wire · bare old routes · hardcode số KPI/series
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Live chart | **none P1** |
| Nearest cite only | `GET mobile-bff/api/v1/report/maintenance-summary` · `GET …/report/assets` (**≠** biểu đồ) |
| DOMAIN-MAP | **GAP** slug `web-rmms-ph-report-chart` · peers period/sudden/stat có row |
| Hub | tile `chart` · **không** Nav · **giữ** placeholder |
| Auth | `/dang-nhap?next=/cuc/bao-cao` |
| Map/GPS / Write / chart lib | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent ChartReport* · **cấm** bind summary như biểu đồ.

## 7. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **N/A** (no write) |
| DES-GRID / filter-bar | **N/A** phone hub |
| DES-RPT R-00 hub · R-01 Live chart N/A/GAP · R-02/R-04 Out | **PASS** (hub-only DoD) |
| real_view_parity | **v1** hub placeholder |
| ROUTE-ALIAS chốt | **PASS** (alias → hub-focus · list deferred) |
| 1 nút · giữ placeholder · cấm Nav · cấm list/chart | **PASS** |
| Grid G-01 hub · G-09 Kind B N/A | **PASS** |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-REPORT-CHART-API | Không path/DTO biểu đồ · **cấm** invent · **cấm** bind summary như chart · giữ placeholder | SA/BE khi có surface |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug khi có chart-report API · Mobile MFE · **cấm** invent | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED hub-focus** · std alias → hub stub · product list deferred | Dev: **không** mount list P1 |
| GAP-PH-SOURCE-FORM | `sourceFormReady=no` · **không** DoD Live chart | CLOSED Design / PO |
| NOTE-PEER-SIBLING | Out · **cấm** đụng period/sudden/stat/journal/inspect | CLOSED Design |
| NOTE-SUBKEY | LOOKUP không `reportChartSub` · dòng phụ = `placeholder` | CLOSED Design |
| NOTE-OLD-ROUTE | bare legacy activity routes từ hub Out | CLOSED Design |
| NOTE-SCOPE / NOTE-PACKKIND | edit_page · packKind=`list` confirmed | CLOSED |
| NOTE-PEER-STAT | report-stat Live ≠ chart P1 | CLOSED Design |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| Live bind | **none P1** · `sourceFormReady=no` · Design chốt hub-only · Progress BE+UI tick = user trước Dev |
| handoff | SA · zone ids · control-map · real_view_parity v1 · **cấm** paste HTML |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T15:10:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
