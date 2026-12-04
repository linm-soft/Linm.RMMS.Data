# Design — web-rmms-ph-report-period

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-period` |
| title | Báo cáo định kỳ |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_6a1df1f2`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · Live list **none P1** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **RPT-05** hub keep only · **RPT-01..04 N/A** deferred |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone hub-placeholder · Kind B **N/A** · Leave **N/A** dirty · G-01..G-03/G-07/G-08 hub PASS · G-04/G-05 N/A GAP |
| real_view_parity | **v1** (hub placeholder parity · **không** fake list) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-report-period` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-period` |
| mfeStdRoute | `/web-rmms-ph-report-period` (alias review · hub-focus stub) · product hub = `/cuc/bao-cao` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/dinh-ky` **deferred P1** |
| twinHub | `/hoat-dong/bao-cao` · twin list `/hoat-dong/bao-cao/dinh-ky` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report peers `report/worklogs` · `report/maintenance-work-logs` (≠ định kỳ) · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-report-period-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-report-period-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` · Live **none** (không tự approve Live bind) |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T13:30:00.000Z` |
| taskId | `task_6a1df1f2` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` |
| sourceFormReady | **no** |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PeriodReport* controller/DTO · POST/PUT/DELETE · bind `GET report/worklogs` / `maintenance-work-logs` as báo cáo định kỳ · mở `/cuc/bao-cao/dinh-ky` P1 · Nav / InAppLink trên tile `period` · mock/fake list SSOT · hardcode VN labels · invent `reportPeriodSub` · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling sudden/stat/chart/journal/inspect · bare legacy activity routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-report-period.md` | feature CTX · hash `ce9b7400…` · CTX packKind=`report` → STATUS=`list` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only · «Báo cáo định kỳ» |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-report-period-{control-hint,real-data}.md` | inventory + §B · GAP định kỳ API |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder · RPT-05 · hub-only |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | sudden/stat/chart/journal/inspect cùng hub · **khác scope** · **cấm** đụng |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title hub Báo cáo) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `ReportHubPage` `/cuc/bao-cao` (+ twin `/hoat-dong/bao-cao`) · tile `period` / LOOKUP `reportPeriod` + `placeholder` · **giữ** `data-placeholder="1"` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/bao-cao/dinh-ky` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer cite only |
| Out | hàng sudden/stat/chart/journal/inspect · invent PeriodReport* · Live GET bind · worklogs as định kỳ |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/bao-cao` | `ReportHubPage` · tile `period`/`reportPeriod` | **giữ** placeholder · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/bao-cao` | cùng `ReportHubPage` | cùng 1 nút nếu hàng có · giữ placeholder |
| **PH-LIST** | `/cuc/bao-cao/dinh-ky` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/bao-cao/dinh-ky` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-report-period` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/bao-cao) tile period [LOOKUP reportPeriod · placeholder · data-placeholder=1]
  · tap = no-op (cấm Nav /cuc/bao-cao/dinh-ky P1)
PH-HUB-TWIN (/hoat-dong/bao-cao) cùng 1 nút nếu hàng có · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-REPORT-PERIOD-API · GAP-PH-DOMAIN-MAP)
PH-STD alias /web-rmms-ph-report-period → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling sudden/stat/chart/journal/inspect — Out (1 nút / task)
NOTE-OLD-ROUTE: bare legacy activity routes from hub Out
NOTE-SUBKEY: no reportPeriodSub in LOOKUP · dòng phụ = placeholder only
NOTE-PEER: worklogs / maintenance-work-logs cite only · ≠ báo cáo định kỳ đủ tờ
```

### ROUTE-ALIAS (RESOLVED — hub-focus)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/bao-cao` · list `/dinh-ky` **deferred** |
| Std alias | `/web-rmms-ph-report-period` → **hub-focus stub** (review) · **không** = product list |
| Twin | hub twin giữ placeholder · twin list deferred |
| Dev | **không** mount list P1 · **không** wire Nav trên `period` · stub alias OK · optional `feature=` meta + focus map |

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory. Report = **RPT-05** only.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.period | Placeholder card | LOOKUP `reportPeriod` · tile `period` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.sudden / stat / chart / journal / inspect | — | sibling report-* · **OUT** · **cấm** đụng |

### B — List (PH-LIST · TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **N/A P1** · **cấm** fake rows / mock SSOT · **cấm** bind worklogs as định kỳ |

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
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `reportPeriod` · `placeholder` · **cấm** hardcode VN mới · **cấm** invent `reportPeriodSub` |
| hub.period | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| hub.sudden…inspect | — | **OUT** |
| list.* | **none P1** | **cấm** bind `GET …/report/worklogs` / `maintenance-work-logs` as định kỳ |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent PeriodReport* |
| Nearest cite only | `GET …/report/worklogs` · `GET …/report/maintenance-work-logs` · Mobile proxy | evidence GAP · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — **không** tự approve Live bind · chờ API báo cáo định kỳ đủ tờ (user/SA).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-report-period` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | List deferred | STD alias | Auth | Public
PH-HUB/TWIN: ReportHub · tile period focus · reportPeriod + placeholder · data-placeholder=1 · tap no Nav
sibling sudden/stat/chart/journal/inspect: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list / worklogs rows as định kỳ
PH-STD: alias note hub-focus stub
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent PeriodReport* · Kind B · write · alert · bind worklogs · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Live bind | **none P1** |
| Nearest cite only | `GET mobile-bff/api/v1/report/worklogs` · `GET mobile-bff/api/v1/report/maintenance-work-logs` (≠ định kỳ đủ tờ) |
| Web BFF cite | peer paths · **cấm** client MFE Mobile |
| DOMAIN-MAP cite | Report peers · **GAP** slug `web-rmms-ph-report-period` |
| Hub Nav | **none** trên `period` P1 |
| Auth | `/dang-nhap?next=` khi cần |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent PeriodReport*.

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
| 1 nút · giữ placeholder · no Nav · no list | **PASS** |
| Grid G-01..G-03/G-07/G-08 hub | **PASS** · G-04/G-05 **N/A** GAP |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-REPORT-PERIOD-API | **giữ** placeholder · **cấm** invent · **cấm** bind worklogs as định kỳ · chờ API định kỳ đủ tờ | SA/BE |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug khi có period-report API · cite worklogs gần nhất ≠ định kỳ · Mobile MFE | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std `/web-rmms-ph-report-period` = hub-focus stub P1 · **không** mount list | Dev stub OK · **cấm** Nav |
| GAP-PH-SOURCE-FORM | `sourceFormReady=no` · hub-only · **không** DoD Live list | SA/PO carry |
| NOTE-PEER-SIBLING | Out · **cấm** đụng sudden/stat/chart/journal/inspect | CLOSED Design |
| NOTE-SUBKEY | LOOKUP không `reportPeriodSub` · dòng phụ = `placeholder` only | CLOSED Design |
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

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T13:30:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
