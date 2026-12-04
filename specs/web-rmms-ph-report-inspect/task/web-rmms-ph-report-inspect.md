# Team lead — Task — web-rmms-ph-report-inspect

| | |
|--|--|
| Feature | `web-rmms-ph-report-inspect` |
| Title | Nhật ký Tuần kiểm (Mobile · Report inspect) |
| Role | `team_lead` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · N/A Kind B · N/A write P1 |
| demo | **N/A** |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*`) |
| contentHash | `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` |
| skillVersion | `2026.09.05.03` |
| writtenAt | `2026-11-14T16:20:00.000Z` |
| taskId | `task_e18e9502` |
| status | **confirmed** |

## route_confirm

| Field | Value |
|-------|-------|
| product | `/cuc/bao-cao/nhat-ky-tuan-kiem` · detail `/:id` optional |
| twin | `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` (nếu hàng hub có) |
| mfeStdRoute | `/web-rmms-ph-report-inspect` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-inspect` |
| alias | `/web-rmms-ph-report-inspect` → product (GAP-PH-ROUTE-ALIAS **RESOLVED**) |
| hub | `/cuc/bao-cao` tile `inspect` · twin hub nếu có |
| decision | **confirm** — URL product + alias ổn định; Dev wire redirect/alias + hub Nav |

## Scope (HARD)

- **In:** hub 1 nút `inspect` (LOOKUP `reportInspect`+`reportInspectSub`) · bỏ placeholder · list Live GET · pager · auth gate · optional detail RO · optional export
- **Out:** Kind B / Modal-Slideout · write POST/PUT/DELETE · invent `PhReportInspect*` · ERP.* / Web BFF client · seed empty · filterBar / LinErpListFilterBar · GPS/map · peers journal/period/sudden/stat/chart · bare `/nhat-ky` `/tuan-kiem` từ hub · Step 4b / migration
- **BE:** reuse Report `ReportQueryController` · Mobile.Bff :5202 catch-all proxy only · **cấm** ERP.*
- **Labels:** `useFormOptions` web-rmms-activity / LOOKUP_STATIC — **cấm** hardcode VN

## Prior gates (confirmed)

| Role | Gate | Ref |
|------|------|-----|
| data_analy | real-data §A+§B PASS · sourceFormReady=yes | `handoff/data_analy-compact.md` |
| po | L-01..L-09 · R-01..R-06 | `po/requirement.md` |
| design | design_confirm=approve · DES A–D | `ui/design.md` · reviewUrl prototype |
| sa | solution_confirm=approve · TZ=tz_day · XCO=xco_na · SHARE=share_na · DOMAIN-MAP+BFF CLOSED | `be/solution-discovery.md` |

## T-* assignments

### T-FE-01 — Hub inspect tile (PH-HUB · PH-HUB-TWIN)

| | |
|--|--|
| Owner | Dev (FE Mobile) |
| Deps | — |
| DoD | Tile `inspect` giữ `reportInspect`+`reportInspectSub` · **bỏ** «Chưa có màn hình.» · Nav → `/cuc/bao-cao/nhat-ky-tuan-kiem` · twin hub cùng hành vi nếu hàng có · NOTE-SUBKEY: wire `subKey=reportInspectSub` · **cấm** thêm nút anh em |

### T-FE-02 — Route alias + product list shell (PH-STD · PH-01)

| | |
|--|--|
| Owner | Dev (FE Mobile) |
| Deps | T-FE-01 |
| DoD | Alias `/web-rmms-ph-report-inspect` → product list · phone max-width 430 · zones PH-01 filters + PH-02 list + PH-03 pager per design · **cấm** Kind B chrome |

### T-FE-03 — Live list GET (PH-02 · PH-03)

| | |
|--|--|
| Owner | Dev (FE Mobile) |
| Deps | T-FE-02 · T-BE-01 |
| DoD | `GET mobile-bff/api/v1/report/patrol-log-inspect?from&to&routeId&search&q&page&pageSize` · map `ReportPatrolLogInspectRowDto` (day/route/staff/km/workItem/condition/status) · empty/error UX · **cấm** mock/seed · **cấm** invent DTO name |

### T-FE-04 — Auth gate (PH-AUTH · PH-PUBLIC)

| | |
|--|--|
| Owner | Dev (FE Mobile) |
| Deps | T-FE-02 |
| DoD | Chưa token → replace `/dang-nhap?next=<product-path>` · giữ public `/cuc` + `/cuc/duong-day-nong` |

### T-FE-05 — Detail RO optional (PH-04)

| | |
|--|--|
| Owner | Dev (FE Mobile) |
| Deps | T-FE-03 |
| DoD | Optional `/:id` RO cùng DTO · không write · skip nếu P1 không ship detail |

### T-FE-06 — Export optional (PH-05)

| | |
|--|--|
| Owner | Dev (FE Mobile) |
| Deps | T-FE-03 · T-BE-02 |
| DoD | Optional `GET …/report/patrol-log-inspect/export` · NOTE-EXPORT · skip OK nếu P1 không ship |

### T-BE-01 — Mobile.Bff proxy verify

| | |
|--|--|
| Owner | Dev (BE / BFF) |
| Deps | — |
| DoD | Confirm `:5202` catch-all `MobileApiProxyController` forwards `…/report/patrol-log-inspect` · **cấm** web-bff client · **cấm** ERP.* · no new controller/entity/migration |

### T-BE-02 — Report endpoint reuse (optional export)

| | |
|--|--|
| Owner | Dev (BE Report) |
| Deps | — |
| DoD | Reuse existing `ReportQueryController` patrol-log-inspect (+ export nếu có) · **cấm** invent PhReportInspect* · Step 4b **skip** |

### T-QA-01 — Scenarios (queued)

| | |
|--|--|
| Owner | QA (`/agent-qa*`) |
| Deps | Dev implement PASS |
| DoD | `qa/scenarios.md` · E2E vs mfeStdUrl + product · L-01..L-09 · R-01..R-06 · **cấm** team_lead/dev chạy e2e/start:std |

## AC map → tasks

| AC | Task |
|----|------|
| Hub 1 nút · drop placeholder · Sub keep | T-FE-01 |
| Alias → product | T-FE-02 |
| Live list + pager + DTO fields | T-FE-03 |
| Auth next= | T-FE-04 |
| Detail RO opt | T-FE-05 |
| Export opt | T-FE-06 · T-BE-02 |
| BFF proxy · no ERP | T-BE-01 |
| Report reuse · no invent | T-BE-02 |
| E2E queued | T-QA-01 |

## Notes → Dev

- NOTE-SUBKEY · NOTE-EXPORT (opt)
- Cite peer desktop `rpt-nhat-ky-tuan-kiem` only — **không** port UI desktop
- Peer journal / old bare routes **Out**
- Implement artifact: `specs/web-rmms-ph-report-inspect/implement/web-rmms-ph-report-inspect.md`

## Full paths

- requirement: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/design.md`
- prototype: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html`
- solution: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/be/solution-discovery.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-inspect-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- MFE: `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile`
- BE: `D:/AI-QLBD/Linm.RMMS.WebService`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/STATUS.md`
- next: `/agent-dev` (implement) · QA queued

## DoR

- [x] Priors confirmed (data_analy · po · design · sa)
- [x] T-* đủ FE/BE/QA · AC map
- [x] route_confirm
- [x] changeScope=edit_page · cấm ERP.* · Step4b skip
- [x] compact handoff ≤5KB
