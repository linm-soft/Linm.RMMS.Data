# Team lead — Task pack — web-rmms-ph-report-chart

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-chart` |
| title | Biểu đồ, phân tích (Mobile Report hub placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder card · N/A ERP Kind B · no write · no Live chart |
| lane | `web` · MFE Mobile |
| role | `team_lead` |
| status | **done** |
| taskId | `task_6b8632b9` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` |
| writtenAt | `2026-11-14T15:30:00.000Z` |
| autoApprove | ON |
| e2eQa | ON — queued `/agent-qa*` |
| sourceFormReady | no |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff :5202 · **cấm ERP.*** |
| mfeStdRoute | `/web-rmms-ph-report-chart` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-chart` |
| product hub | `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` |
| product list | `/cuc/bao-cao/bieu-do` (+ twin) — **deferred** · **cấm** mount P1 |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/ui/prototype/index.html` |

## Prior gates (confirmed)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed · design_confirm approve | `handoff/design-compact.md` |
| sa | confirmed · solution_confirm approve | `handoff/sa-compact.md` |

## Scope lock

- **In:** hub tile `chart` / LOOKUP `reportChart` **giữ** placeholder · giữ `data-placeholder=1` · giữ «Chưa có màn hình.» · **cấm** Nav · alias `/web-rmms-ph-report-chart` → hub-focus stub · twin hub cùng 1 nút nếu có · auth next= · LOOKUP labels
- **Out:** invent ChartReport* · bind maintenance-summary như biểu đồ · hardcode số · mock chart/list SSOT · POST/PUT/DELETE · mount `/bieu-do` · Kind B filterBar · GPS/map/chart engine · sibling period/sudden/stat/journal/inspect · export · migration/Step4b · new entity · Web BFF client · ERP.*
- **BE:** Live chart **none P1** · cite-only GET maintenance-summary / report/assets (≠ biểu đồ · peer=report-stat) · GAP-PH-DOMAIN-MAP **CLOSED** SA · GAP-PH-REPORT-CHART-API open non-blocking placeholder DoD
- **Alias:** GAP-PH-ROUTE-ALIAS **RESOLVED** Design — hub-focus (list deferred · Dev không mount)

## route_confirm

| Route | Action | Owner |
|-------|--------|-------|
| hub `/cuc/bao-cao` (+ twin) tile `chart` | **giữ** placeholder · **cấm** Nav | Dev FE |
| `/cuc/bao-cao/bieu-do` (+ twin) | **deferred** · **cấm** mount P1 | — |
| `/web-rmms-ph-report-chart` | **alias → hub-focus** (std stub) | Dev FE |
| Auth `/dang-nhap?next=/cuc/bao-cao` | guest replace | Dev FE |

**route_confirm:** approve (hub + hub-focus alias đã chốt Design/SA · không URL mới entity · list deferred)

## Zones (ids)

PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · PH-LIST(deferred) · PH-LIST-TWIN(deferred)

## API (Live)

| Method | Path | Use |
|--------|------|-----|
| — | Live chart | **none P1** |
| GET | `…/report/maintenance-summary` | cite-only · ≠ biểu đồ · peer report-stat |
| GET | `…/report/assets` | cite-only · ≠ biểu đồ |
| — | Auth session → `/dang-nhap?next=/cuc/bao-cao` | PH-AUTH |
| — | Public keep `/cuc` + `/cuc/duong-day-nong` | PH-PUBLIC |

**cấm** invent ChartReport* · **cấm** bind summary-as-biểu-đồ · entity/migration **none** · Step 4b skip

## Dev assign — T-*

### T-01 · Hub keep placeholder (PH-HUB · PH-HUB-TWIN)

| | |
|--|--|
| owner | Dev FE |
| deps | — |
| files (hint) | ReportHubPage / hub bao-cao · LOOKUP `reportChart` |
| do | 1 nút `chart` · **giữ** `data-placeholder=1` · **giữ** placeholder text LOOKUP · **cấm** Nav · **cấm** drop placeholder · twin `/hoat-dong/bao-cao` cùng giữ nếu hàng có · **cấm** sibling tiles |
| AC | G-01..G-03 · R-00 hub · R-03 sibling Out |
| status | pending |

### T-02 · Auth + public keep (PH-AUTH · PH-PUBLIC)

| | |
|--|--|
| owner | Dev FE |
| deps | T-01 |
| do | chưa token → replace `/dang-nhap?next=/cuc/bao-cao` · giữ mở `/cuc` + hotline |
| AC | G-12 |
| status | pending |

### T-03 · Alias std hub-focus (PH-STD)

| | |
|--|--|
| owner | Dev FE |
| deps | T-01 |
| do | `/web-rmms-ph-report-chart` → hub-focus stub (không mount list/chart) · mfeStdUrl parity · **cấm** redirect sang `/bieu-do` |
| AC | GAP-PH-ROUTE-ALIAS Design CLOSED · peerStdUrl |
| status | pending |

### T-04 · Labels LOOKUP

| | |
|--|--|
| owner | Dev FE |
| deps | T-01 |
| do | `useFormOptions` web-rmms-activity / LOOKUP `reportChart` + `placeholder` · **cấm** reportChartSub · **cấm** hardcode VN |
| AC | NOTE-SUBKEY CLOSED Design |
| status | pending |

### T-05 · No Live / no invent / no list mount (HARD)

| | |
|--|--|
| owner | Dev FE |
| deps | T-01 · T-03 |
| do | **cấm** GET chart Live · **cấm** invent ChartReport* · **cấm** bind maintenance-summary như biểu đồ · **cấm** hardcode số · **cấm** mount `/cuc/bao-cao/bieu-do` (+ twin) · **cấm** mock chart SSOT · write Out · Step4b/migration skip · ERP.* / Web BFF Out |
| AC | R-01 N/A/GAP · R-02/R-04 Out · GAP-PH-REPORT-CHART-API non-blocking · sourceFormReady=no |
| status | pending |

### T-06 · QA handoff prep (no e2e ở Dev)

| | |
|--|--|
| owner | Dev → QA |
| deps | T-01..T-05 |
| do | implement notes + scenarios ids G-* / R-* · E2E **chỉ** `/agent-qa*` · **cấm** yarn e2e/start:std ở Dev trừ localRoot packet |
| AC | e2eQa queued · hub-only placeholder DoD |
| status | pending |

## Grid / Report AC map

| id | note |
|----|------|
| G-01..G-03 | hub keep placeholder + twin · no Nav |
| G-04..G-11 | N/A P1 (list/chart deferred · Live none) |
| G-12 | auth next=/cuc/bao-cao |
| R-00 | hub entry PASS |
| R-01 | Live chart N/A/GAP |
| R-02 | export Out |
| R-03 | sibling cite Out |
| R-04 | write Out |

## Out of scope (HARD)

- ERP.* / Web BFF client
- invent ChartReport* API/entity
- bind summary-as-biểu-đồ · hardcode số · mock chart/list SSOT
- POST/PUT/DELETE · export · mount `/bieu-do`
- Step 4b / migration
- yarn build / e2e / start:std ở team_lead (và Dev trừ packet cho phép)

## DoR team_lead

- [x] Prior data_analy/po/design/sa confirmed + compact
- [x] changeScope=edit_page · control-hint + real-data present
- [x] T-01..T-06 đủ owner/deps/AC
- [x] route_confirm approve (hub-focus · list deferred)
- [x] handoff compact written
- [x] STATUS → team_lead confirmed · next=dev pending
- [x] **cấm** implement code / e2e ở role này

## Full paths

- requirement: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/ui/design.md`
- solution: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/be/solution-discovery.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-real-data.md`
- compact prior: `handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md`
- next: Dev → `implement/web-rmms-ph-report-chart.md`
