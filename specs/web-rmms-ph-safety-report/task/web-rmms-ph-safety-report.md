# Team lead — Task — web-rmms-ph-safety-report

> Status: **confirmed** · task `task_623b1947` · writtenAt `2026-11-14T13:10:00.000Z`  
> packKind=`list` · changeScope=`edit_page` · skillVersion=`2026.09.05.03`  
> contentHash=`sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829`

| | |
|--|--|
| Feature | `web-rmms-ph-safety-report` |
| Title | Báo cáo An toàn giao thông (hub placeholder) |
| Role | `team_lead` |
| Lane | `web` · MFE `Linm.Web.RMMS.Mobile` |
| BE | `Linm.RMMS.WebService` · domain `report` · **cấm ERP.*** |
| Demo | **N/A** · sourceFormReady=`no` |
| autoApprove | ON · design_confirm=`approve` · solution_confirm=`approve` |
| e2eQa | ON (queued `/agent-qa*` only) |

## Scope (P1)

- **edit_page** Mobile · phone ≤430 · hub placeholder only.
- **1 nút:** product hub `/cuc/atgt` (+ twin `/hoat-dong/atgt` nếu hàng có) row `report`.
- **Giữ:** LOOKUP `safetyReport` + `safetyReportSub` + `placeholder` · text «Chưa có màn hình.» · `data-placeholder=1`.
- **Cấm:** Nav sang `/bao-cao` · mount list UI · bind Live API · invent `SafetyReport*` · POST/PUT/DELETE · ERP.* / Web BFF client · sibling `result` · GPS · filterBar Kind B.
- **Live bind:** none P1 · cite only `GET report/traffic-accidents` (+ export / mobile-bff) ≠ ATGT tờ · peer `rpt-tngt`.
- **List** `/cuc/atgt/bao-cao` (+ twin) **deferred** — chờ API ATGT đủ tờ (GAP-PH-SAFETY-REPORT-API).
- **Auth:** chưa token → `/dang-nhap?next=<path>` · giữ public `/cuc` + `/cuc/duong-day-nong`.
- **AC:** Grid N/A · Report **RPT-05** only · RPT-01..04 N/A deferred.
- **Step 4b / migration / entity:** none · skip.

## route_confirm

| Route | Action P1 | Notes |
|-------|-----------|-------|
| `/cuc/atgt` (+ twin `/hoat-dong/atgt`) | **KEEP** hub | SafetyHubPage · row `report` placeholder |
| `/cuc/atgt/bao-cao` (+ twin) | **NO mount** | deferred |
| `/web-rmms-ph-safety-report` (mfeStd) | **hub-focus stub** | mirror hub placeholder · **không** list |
| ≠ Asset `web-rmms-ph-asset-atgt` | — | out of scope |

`route_confirm=approve` (autoApprove) · GAP-PH-ROUTE-ALIAS CLOSED Design · Dev = hub-focus only.

## FormMode ↔ API

| Zone / control | FormMode | API P1 |
|----------------|----------|--------|
| hub.report / reportSub / placeholder | Placeholder RO | **none** |
| list.* | N/A deferred | **none** |
| auth.gate | Navigate | session / dang-nhap |
| std.alias PH-STD | Placeholder | **none** |

## T-* assignment

| id | owner | deps | DoD (PASS) | Out |
|----|-------|------|------------|-----|
| **T-FE-01** | Dev | — | Hub `/cuc/atgt` (+ twin nếu có) row `report`: giữ LOOKUP labels + «Chưa có màn hình.» + `data-placeholder=1` · **cấm** onClick Nav `/bao-cao` | invent screen · remove placeholder |
| **T-FE-02** | Dev | T-FE-01 | Alias `/web-rmms-ph-safety-report` = hub-focus stub (parity PH-HUB) · **cấm** list mount · optional `data-mfe-feature` meta (NOTE-MFE-FEATURE-ATTR) | list grid · fake data |
| **T-FE-03** | Dev | — | Auth gate: no token → replace `/dang-nhap?next=` · public keep `/cuc` + hotline | break public routes |
| **T-FE-04** | Dev | T-FE-01 | Labels only via LOOKUP_STATIC `web-rmms-activity` (`safetyReport`/`safetyReportSub`/`placeholder`) · **cấm** hardcode VN mới | hardcode strings |
| **T-BE-01** | Dev | — | **SKIP P1** — no Live FE client · no new controller/DTO · no migration · **cấm** bind traffic-accidents-as-ATGT · **cấm** invent SafetyReport* | Live bind · ERP.* |
| **T-QA-01** | QA | T-FE-01..04 | Scenarios RPT-05: hub keep placeholder · no Nav · alias hub-focus · auth next= · public keep · no Live call | e2e list / Live assert |
| **T-QA-02** | QA | T-QA-01 | Negative: cấm list `/bao-cao` mount · cấm sibling result · cấm TNGT-as-ATGT | — |

## Dev notes (implement)

- MFE cwd: `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile`
- BE cite only: `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP `report` · Mobile.Bff `:5202`
- Prototype/reviewUrl: `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/ui/prototype/index.html`
- mfeStdUrl: `http://localhost:9301/web-rmms-ph-safety-report`
- Zones: PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · PH-LIST deferred
- Peer/near: rpt-tngt cite · ≠ asset-atgt · bare legacy activity routes Out

## QA notes

- e2e / `yarn start:std` **chỉ** role QA · team_lead/dev doc **cấm**.
- Assert RPT-05 + negatives T-QA-02 · Grid Kind B N/A.

## Open (non-blocking P1)

- GAP-PH-SAFETY-REPORT-API → BE/SA re-pass trước Live
- GAP-PH-DOMAIN-MAP → **RESOLVED SA** (slug → report)
- GAP-PH-ROUTE-ALIAS → **RESOLVED Design** (hub-focus)
- NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-TNGT · NOTE-OLD-ROUTE · NOTE-MFE-FEATURE-ATTR (Dev optional)

## Prior artifacts

- data_analy-compact · po-compact · design-compact · sa-compact (all confirmed)
- full: control-hint · real-data · po/requirement · ui/design · be/solution-discovery

## Handoff next

- **Dev** → `implement/web-rmms-ph-safety-report.md` · T-FE-01..04 · T-BE-01 SKIP
- **QA** → queued e2e · `qa/scenarios.md`
- **Review** → pending sau QA
