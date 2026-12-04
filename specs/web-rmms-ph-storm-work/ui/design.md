# Design — web-rmms-ph-storm-work

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-work` |
| title | Hoạt động phòng chống thiên tai |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_2c707b81`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · Live list **none P1** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone hub-placeholder · Kind B **N/A** · Leave **N/A** dirty · cite PO AC-HUB / HUB-GRID-PROXY |
| real_view_parity | **v1** (hub placeholder parity · **không** fake list) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| mfeStdRoute | `/web-rmms-ph-storm-work` (alias review · hub-focus stub) · product hub = `/cuc/thien-tai` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/ung-pho` **deferred P1** |
| twinHub | `/hoat-dong/thien-tai` · twin list `/hoat-dong/thien-tai/ung-pho` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **không** API hoạt động ứng phó · **cấm ERP.*** · **cấm** invent StormWork* |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-storm-work-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-storm-work-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` · Live **none** (không tự approve Live bind) |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T12:00:00.000Z` |
| taskId | `task_2c707b81` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |
| sourceFormReady | **no** |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent StormWork* · POST/PUT/DELETE · bind `report/disasters` as storm-work · mở `/cuc/thien-tai/ung-pho` P1 · Nav / InAppLink trên hàng `work` · mock/fake list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling `doc`/`forecast`/`result` · bare legacy activity routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-storm-work.md` | feature CTX · hash `23dc7cff…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only · NOTE-LABEL-SHEET |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-storm-work-{control-hint,real-data}.md` | inventory + §B · GAP API hoạt động ứng phó |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder + sub · AC-HUB |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | storm-doc / storm-forecast / storm-result cùng hub · **khác scope** · **cấm** đụng |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title hub thiên tai) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `StormHubPage` `/cuc/thien-tai` (+ twin `/hoat-dong/thien-tai`) · hàng `work` / LOOKUP `stormWork` + `stormWorkSub` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/thien-tai/ung-pho` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer cite only |
| Out | hàng `doc`/`forecast`/`result` · invent StormWork* · Live GET bind · disasters as storm-work |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/thien-tai` | `StormHubPage` · row `work`/`stormWork` | **giữ** placeholder + sub · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/thien-tai` | cùng `StormHubPage` | cùng 1 nút nếu hàng có · giữ placeholder |
| **PH-LIST** | `/cuc/thien-tai/ung-pho` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/thien-tai/ung-pho` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-storm-work` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/thien-tai) row work [LOOKUP stormWork · stormWorkSub · data-placeholder=1 · placeholder]
  · tap = no-op (cấm Nav /cuc/thien-tai/ung-pho P1)
PH-HUB-TWIN (/hoat-dong/thien-tai) cùng 1 nút nếu hàng có · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-STORM-WORK-API · GAP-PH-DOMAIN-MAP)
PH-STD alias /web-rmms-ph-storm-work → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling doc/forecast/result — Out (1 nút / task)
NOTE-OLD-ROUTE: bare legacy activity routes from hub Out
NOTE-LABEL-SHEET: tờ «Hoạt động phòng chống thiên tai» vs LOOKUP stormWork=«Hoạt động» — giữ LOOKUP keys
```

### ROUTE-ALIAS (RESOLVED — hub-focus)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/thien-tai` · list `/ung-pho` **deferred** |
| Std alias | `/web-rmms-ph-storm-work` → **hub-focus stub** (review) · **không** = product list |
| Twin | hub twin giữ placeholder · twin list deferred |
| Dev | **không** mount list P1 · **không** wire Nav trên `work` · stub alias OK · optional `feature=` meta (NOTE-MFE-FEATURE-ATTR) |

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.work | Placeholder card | LOOKUP `stormWork` · row `work` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.workSub | Text RO | LOOKUP `stormWorkSub` · **giữ** trên đúng nút này |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.doc / forecast / result | — | peers storm-* · **OUT** · **cấm** đụng |

### B — List (PH-LIST · TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **N/A P1** · **cấm** fake rows / mock SSOT · **cấm** invent StormWork* · **cấm** bind disasters |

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
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `stormWork` · `stormWorkSub` · `placeholder` · **cấm** hardcode VN mới |
| hub.work | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.workSub | Text RO LOOKUP | giữ dòng phụ tờ |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| hub.doc / forecast / result | — | **OUT** |
| list.* | **none P1** | **cấm** invent StormWork* · **cấm** bind `report/disasters` as storm-work |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent StormWork* |
| Nearest cite only | `GET …/report/disasters` · `rpt-thien-tai` | báo cáo đã ghi ≠ hoạt động ứng phó · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — **không** tự approve Live bind · chờ API hoạt động ứng phó / chuẩn bị / khắc phục đúng (user/SA).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-storm-work` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | List deferred | STD alias | Auth | Public
PH-HUB/TWIN: StormHub · row work focus · stormWork + stormWorkSub + placeholder · data-placeholder=1 · tap no Nav
sibling doc/forecast/result: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list / invent StormWork* / bind disasters
PH-STD: alias note hub-focus stub
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent StormWork* · Kind B · write · alert · disasters as storm-work · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Live bind | **none P1** |
| Nearest cite only | `GET api/v1/report/disasters` · Mobile proxy · `rpt-thien-tai` (**không** bind) |
| Hub Nav | **none** trên `work` P1 |
| Auth | `/dang-nhap?next=` khi cần |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent StormWork*.

## 7. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **N/A** (no write) |
| DES-GRID / filter-bar / DES-RPT | **N/A** phone hub |
| real_view_parity | **v1** |
| ROUTE-ALIAS chốt | **PASS** (alias → hub-focus stub) |
| 1 nút · giữ placeholder+Sub · no Nav · no list | **PASS** |
| AC-HUB / HUB-GRID-PROXY | **PASS** (cite PO hub-placeholder) |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-STORM-WORK-API | **giữ** placeholder · **cấm** invent · **cấm** bind disasters as storm-work · chờ API hoạt động ứng phó | SA/BE |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug khi có storm-work API · Mobile MFE · cite `rpt-thien-tai` ≠ storm-work | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std `/web-rmms-ph-storm-work` = hub-focus stub P1 · **không** mount list | Dev stub OK · **cấm** Nav |
| NOTE-PEER-SIBLING | Out · **cấm** đụng hàng `doc`/`forecast`/`result` | CLOSED Design |
| NOTE-NEAR-DISASTERS | cite only · **cấm** Live bind | CLOSED Design (carry SA) |
| NOTE-LABEL-SHEET | giữ LOOKUP `stormWork`/`stormWorkSub` · cấm hardcode VN | CLOSED Design |
| NOTE-OLD-ROUTE | bare legacy activity routes từ hub Out | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |
| NOTE-MFE-FEATURE-ATTR | optional `feature=` meta · **không** mở Nav | Dev optional |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| Live bind | **none** · `sourceFormReady=no` · **cấm** tự approve Live web bind |
| handoff | SA · zone ids · control-map · real_view_parity v1 · Live none · **cấm** paste HTML · **cấm** Live list P1 |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T12:00:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
