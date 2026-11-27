# Design — web-rmms-ph-safety-report

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-safety-report` |
| title | Báo cáo An toàn giao thông |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_b27febd6`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · Live list **none P1** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **RPT-05** hub keep only · **RPT-01..04 N/A** deferred |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone hub-placeholder · Kind B **N/A** · Leave **N/A** dirty |
| real_view_parity | **v1** (hub placeholder parity · **không** fake list) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-safety-report` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-report` |
| mfeStdRoute | `/web-rmms-ph-safety-report` (alias review · hub-focus stub) · product hub = `/cuc/atgt` |
| productRoute | hub `/cuc/atgt` · list `/cuc/atgt/bao-cao` **deferred P1** |
| twinHub | `/hoat-dong/atgt` · twin list `/hoat-dong/atgt/bao-cao` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/traffic-accidents` / `rpt-tngt` (≠ ATGT tờ) · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-safety-report-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-safety-report-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` · Live **none** (không tự approve Live bind) |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T12:50:00.000Z` |
| taskId | `task_b27febd6` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` |
| sourceFormReady | **no** |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent SafetyReport* controller/DTO · POST/PUT/DELETE · bind `GET report/traffic-accidents` as báo cáo ATGT tờ · mở `/cuc/atgt/bao-cao` P1 · Nav / InAppLink trên hàng `report` · mock/fake list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling `result` · bare legacy activity routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-safety-report.md` | feature CTX · hash `985ab72d…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only · «Báo cáo An toàn giao thông» |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-safety-report-{control-hint,real-data}.md` | inventory + §B · GAP ATGT tờ API |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder + sub · RPT-05 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `web-rmms-ph-safety-result` cùng hub · **khác scope** · **cấm** đụng |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title hub ATGT) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `SafetyHubPage` `/cuc/atgt` (+ twin `/hoat-dong/atgt`) · hàng `report` / LOOKUP `safetyReport` + `safetyReportSub` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/atgt/bao-cao` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer cite only |
| Out | hàng `result` · invent SafetyReport* · Live GET bind · traffic-accidents as ATGT tờ |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/atgt` | `SafetyHubPage` · row `report`/`safetyReport` | **giữ** placeholder + sub · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/atgt` | cùng `SafetyHubPage` | cùng 1 nút nếu hàng có · giữ placeholder |
| **PH-LIST** | `/cuc/atgt/bao-cao` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/atgt/bao-cao` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-safety-report` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/atgt) row report [LOOKUP safetyReport · safetyReportSub · data-placeholder=1 · placeholder]
  · tap = no-op (cấm Nav /cuc/atgt/bao-cao P1)
PH-HUB-TWIN (/hoat-dong/atgt) cùng 1 nút nếu hàng có · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-SAFETY-REPORT-API · GAP-PH-DOMAIN-MAP)
PH-STD alias /web-rmms-ph-safety-report → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling result — Out (1 nút / task)
NOTE-OLD-ROUTE: bare legacy activity routes from hub Out
NOTE-NEAR-TNGT: traffic-accidents cite only · ≠ báo cáo ATGT đủ tờ
```

### ROUTE-ALIAS (RESOLVED — hub-focus)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/atgt` · list `/bao-cao` **deferred** |
| Std alias | `/web-rmms-ph-safety-report` → **hub-focus stub** (review) · **không** = product list |
| Twin | hub twin giữ placeholder · twin list deferred |
| Dev | **không** mount list P1 · **không** wire Nav trên `report` · stub alias OK · optional `feature=` meta + focus map |

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory. Report = **RPT-05** only.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.report | Placeholder card | LOOKUP `safetyReport` · row `report` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.reportSub | Text RO | LOOKUP `safetyReportSub` · **giữ** trên đúng nút này |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.result | — | sibling `web-rmms-ph-safety-result` · **OUT** · **cấm** đụng |

### B — List (PH-LIST · TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **N/A P1** · **cấm** fake rows / mock SSOT · **cấm** bind traffic-accidents |

### C — Detail — Out P1

| id | controlHint | note |
|----|-------------|------|
| detail.* | — | **Out** |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=<path>` khi surface cần token |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `safetyReport` · `safetyReportSub` · `placeholder` · **cấm** hardcode VN mới |
| hub.report | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.reportSub | Text RO LOOKUP | giữ dòng phụ tờ |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| hub.result | — | **OUT** |
| list.* | **none P1** | **cấm** bind `GET …/report/traffic-accidents` as ATGT tờ |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent SafetyReport* |
| Nearest cite only | `GET …/report/traffic-accidents` · Mobile proxy · web-bff cite · `rpt-tngt` | evidence GAP · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — **không** tự approve Live bind · chờ API báo cáo ATGT đủ tờ (user/SA).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-safety-report` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | List deferred | STD alias | Auth | Public
PH-HUB/TWIN: SafetyHub · row report focus · safetyReport + safetyReportSub + placeholder · data-placeholder=1 · tap no Nav
sibling result: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list / traffic-accidents rows
PH-STD: alias note hub-focus stub
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent SafetyReport* · Kind B · write · alert · bind traffic-accidents · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Live bind | **none P1** |
| Nearest cite only | `GET mobile-bff/api/v1/report/traffic-accidents` (TNGT ≠ báo cáo ATGT đủ tờ) |
| Export cite | `GET …/traffic-accidents/export` · cite only |
| Web BFF cite | `GET web-bff/api/v1/report/traffic-accidents` · **cấm** client MFE Mobile |
| DOMAIN-MAP cite | `rpt-tngt` · **GAP** slug `web-rmms-ph-safety-report` |
| Hub Nav | **none** trên `report` P1 |
| Auth | `/dang-nhap?next=` khi cần |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent SafetyReport*.

## 7. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **N/A** (no write) |
| DES-GRID / filter-bar / DES-RPT-01..04 | **N/A** phone hub deferred |
| DES-RPT / RPT-05 | **PASS** hub keep placeholder only |
| real_view_parity | **v1** |
| ROUTE-ALIAS chốt | **PASS** (alias → hub-focus stub) |
| 1 nút · giữ placeholder+Sub · no Nav · no list | **PASS** |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-SAFETY-REPORT-API | **giữ** placeholder · **cấm** invent · **cấm** bind traffic-accidents as ATGT tờ · chờ API báo cáo ATGT đủ tờ | SA/BE |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug khi có safety-report ATGT API · cite `rpt-tngt` / traffic-accidents gần nhất ≠ ATGT tờ · Mobile MFE | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std `/web-rmms-ph-safety-report` = hub-focus stub P1 · **không** mount list | Dev stub OK · **cấm** Nav |
| NOTE-PEER-SIBLING | Out · **cấm** đụng hàng `result` | CLOSED Design |
| NOTE-NEAR-TNGT | traffic-accidents cite only · ≠ báo cáo ATGT đủ tờ | CLOSED Design |
| NOTE-OLD-ROUTE | bare legacy activity routes từ hub Out | CLOSED Design |
| NOTE-MFE-FEATURE-ATTR | optional Dev meta `feature=` + focus map · **không** mở Nav | Dev optional |
| NOTE-SCOPE / NOTE-PACKKIND | edit_page · packKind=`list` confirmed | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| Live bind | **none** · `sourceFormReady=no` · **cấm** tự approve Live web bind |
| handoff | SA · zone ids · control-map · real_view_parity v1 · Live none · **cấm** paste HTML · **cấm** Live list P1 |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T12:50:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
