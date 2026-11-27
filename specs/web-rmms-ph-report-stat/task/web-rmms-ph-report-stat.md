# Team lead — Task pack — web-rmms-ph-report-stat

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-stat` |
| title | Thống kê, tổng hợp (Mobile Report Live) |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+KPI RO + assets RO) · N/A ERP Kind B · no write |
| lane | `web` · MFE Mobile |
| role | `team_lead` |
| status | **done** |
| taskId | `task_7085f317` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` |
| writtenAt | `2026-11-14T15:00:00.000Z` |
| autoApprove | ON |
| e2eQa | ON — queued `/agent-qa*` |
| sourceFormReady | yes |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff :5202 · **cấm ERP.*** |
| mfeStdRoute | `/web-rmms-ph-report-stat` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| product list | `/cuc/bao-cao/thong-ke` · twin `/hoat-dong/bao-cao/thong-ke` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html` |

## Prior gates (confirmed)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed · design_confirm approve | `handoff/design-compact.md` |
| sa | confirmed · solution_confirm approve | `handoff/sa-compact.md` |

## Scope lock

- **In:** hub tile `stat`/`reportStat` wire · drop placeholder · Nav → product list · Live GET `maintenance-summary` (+Kpis/Items) · Live GET `report/assets` · search/q + optional from/to/workType · pager · auth next= · alias → product · twin hub same wire · LOOKUP labels
- **Out:** invent ReportStat* · mock · POST/PUT/DELETE · Kind B filterBar · GPS/map · sibling period/sudden/chart/journal/inspect · export P1 · migration/Step4b · new entity · Web BFF client · ERP.*
- **BE:** reuse ReportQueryController · Mobile.Bff catch-all proxy only · GAP-PH-DOMAIN-MAP + GAP-PH-MOBILE-BFF **closed** — Dev verify wire, không invent API
- **Alias:** GAP-PH-ROUTE-ALIAS **RESOLVED** Design — `/web-rmms-ph-report-stat` → product list

## route_confirm

| Route | Action | Owner |
|-------|--------|-------|
| `/cuc/bao-cao/thong-ke` | product list (keep/wire Live) | Dev FE |
| `/hoat-dong/bao-cao/thong-ke` | twin product list | Dev FE |
| `/web-rmms-ph-report-stat` | **alias → product list** (std) | Dev FE |
| hub `/cuc/bao-cao` (+ twin) tile `stat` | Nav + drop placeholder | Dev FE |

**route_confirm:** approve (alias + product paths đã chốt Design/SA · không URL mới entity)

## Zones (ids)

PH-00 · PH-HUB · PH-HUB-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-STD · PH-AUTH · PH-PUBLIC

## API (Live only)

| Method | Path | Use |
|--------|------|-----|
| GET | `mobile-bff/api/v1/report/maintenance-summary` | KPI + Items + pager |
| GET | `mobile-bff/api/v1/report/assets` | assets RO section |
| — | Auth session → `/dang-nhap?next=/cuc/bao-cao/thong-ke` | PH-AUTH |
| — | Public keep `/cuc` + `/cuc/duong-day-nong` | PH-PUBLIC |

DTO: `ReportMaintenanceSummaryPagedResult` · `ReportAssetRowDto` · cấm invent ReportStat*

## Dev assign — T-*

### T-01 · Hub wire (PH-HUB · PH-HUB-TWIN)

| | |
|--|--|
| owner | Dev FE |
| deps | — |
| files (hint) | ReportHubPage / hub bao-cao · LOOKUP `reportStat` |
| do | 1 nút `stat` · drop `data-placeholder` + placeholder text trên hàng đã wire · Nav → `/cuc/bao-cao/thong-ke` · twin `/hoat-dong/bao-cao` cùng wire nếu hàng có · **cấm** sibling tiles |
| AC | G-01..G-03 · R-03 sibling Out |
| status | pending |

### T-02 · List Live + KPI (PH-01 · PH-02)

| | |
|--|--|
| owner | Dev FE |
| deps | T-01 (route reachable) |
| do | Page list product path · GET maintenance-summary · render KPI 6 RO + Items rows · empty/error toast · **cấm** alert · **cấm** mock |
| AC | G-04..G-07 · R-00 · R-01 · R-04 write Out |
| status | pending |

### T-03 · Search / optional filters / pager (PH-03)

| | |
|--|--|
| owner | Dev FE |
| deps | T-02 |
| do | search/q · optional from/to/workType · pager trên Items · Kind B filterBar **N/A** |
| AC | G-08 · G-09 N/A · G-10 |
| status | pending |

### T-04 · Assets RO section (PH-04)

| | |
|--|--|
| owner | Dev FE |
| deps | T-02 |
| do | GET report/assets · ListRow Route/Item/Qty/… · RO only |
| AC | G-11 · R-01 |
| status | pending |

### T-05 · Auth + public keep (PH-AUTH · PH-PUBLIC)

| | |
|--|--|
| owner | Dev FE |
| deps | T-02 |
| do | chưa token → replace `/dang-nhap?next=/cuc/bao-cao/thong-ke` · giữ mở `/cuc` + hotline |
| AC | G-12 |
| status | pending |

### T-06 · Alias std route (PH-STD)

| | |
|--|--|
| owner | Dev FE |
| deps | T-02 |
| do | `/web-rmms-ph-report-stat` → product list (redirect/alias) · mfeStdUrl parity |
| AC | GAP-PH-ROUTE-ALIAS Design · peerStdUrl |
| status | pending |

### T-07 · Labels LOOKUP

| | |
|--|--|
| owner | Dev FE |
| deps | T-01 |
| do | `useFormOptions` web-rmms-activity / LOOKUP `reportStat` · **cấm** reportStatSub · **cấm** hardcode VN |
| AC | NOTE-SUBKEY CLOSED Design |
| status | pending |

### T-08 · BFF/API verify (no invent)

| | |
|--|--|
| owner | Dev FE (+ BE chỉ nếu proxy broken) |
| deps | T-02 · T-04 |
| do | Confirm Mobile.Bff :5202 proxy `report/**` · reuse ReportQueryController · **cấm** Web BFF client · **cấm** new controller/DTO ReportStat* · migration/Step4b **skip** |
| AC | SA GAP closed · TZ=tz_display · XCO=xco_na · SHARE=share_na |
| status | pending |

### T-09 · QA handoff prep (no e2e ở Dev)

| | |
|--|--|
| owner | Dev → QA |
| deps | T-01..T-08 |
| do | implement notes + scenarios ids G-* / R-* · E2E **chỉ** `/agent-qa*` · **cấm** yarn e2e/start:std ở Dev trừ localRoot packet |
| AC | e2eQa queued |
| status | pending |

## Grid / Report AC map

| id | note |
|----|------|
| G-01..G-03 | hub wire + placeholder drop + twin |
| G-04..G-07 | Live list + KPI RO |
| G-08 | search/q |
| G-09 | Kind B N/A |
| G-10 | pager |
| G-11 | assets RO |
| G-12 | auth next= |
| R-00 | list confirm |
| R-01 | Live PASS |
| R-02 | export Out |
| R-03 | sibling cite Out |
| R-04 | write Out |

## Out of scope (HARD)

- ERP.* / Web BFF client
- invent ReportStat* API/entity
- mock data SSOT
- POST/PUT/DELETE · export P1
- Step 4b / migration
- yarn build / e2e / start:std ở team_lead (và Dev trừ packet cho phép)

## DoR team_lead

- [x] Prior data_analy/po/design/sa confirmed + compact
- [x] changeScope=edit_page · control-hint + real-data present
- [x] T-01..T-09 đủ owner/deps/AC
- [x] route_confirm approve
- [x] handoff compact written
- [x] STATUS → team_lead confirmed · next=dev pending
- [x] **cấm** implement code / e2e ở role này

## Full paths

- requirement: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/design.md`
- solution: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/be/solution-discovery.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-stat-real-data.md`
- compact prior: `handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md`
- next: Dev → `implement/web-rmms-ph-report-stat.md`
