# Design — web-rmms-ph-storm-result

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-result` |
| title | Kết quả phòng chống thiên tai |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_37fec525`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · Live list **none P1** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone hub-placeholder · Kind B **N/A** · Leave **N/A** dirty · cite PO LIST-AC-01..05 |
| real_view_parity | **v1** (hub placeholder parity · **không** fake list) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-storm-result` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-result` |
| mfeStdRoute | `/web-rmms-ph-storm-result` (alias review · hub-focus stub) · product hub = `/cuc/thien-tai` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/ket-qua` **deferred P1** |
| twinHub | `/hoat-dong/thien-tai` · twin list `/hoat-dong/thien-tai/ket-qua` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/disasters` / `rpt-thien-tai` (≠ storm-result) · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-storm-result-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-storm-result-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` · Live **none** (không tự approve Live bind) |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T19:15:00.000Z` |
| taskId | `task_37fec525` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` |
| sourceFormReady | **no** |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent StormResult* controller/DTO · POST/PUT/DELETE · bind `GET report/disasters` as kết quả ứng phó · mở `/cuc/thien-tai/ket-qua` P1 · Nav / InAppLink trên hàng `result` · mock/fake list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling `doc`/`forecast`/`work` · bare legacy activity routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-storm-result.md` | feature CTX · hash `be6f06bf…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only · «Kết quả phòng chống thiên tai» |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-storm-result-{control-hint,real-data}.md` | inventory + §B · GAP storm-result API |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder + sub · LIST-AC-01..05 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | storm-doc / storm-forecast / storm-work cùng hub · **khác scope** · **cấm** đụng |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title hub thiên tai) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `StormHubPage` `/cuc/thien-tai` (+ twin `/hoat-dong/thien-tai`) · hàng `result` / LOOKUP `stormResult` + `stormResultSub` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/thien-tai/ket-qua` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer cite only |
| Out | hàng `doc`/`forecast`/`work` · invent StormResult* · Live GET bind · disasters as storm-result |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/thien-tai` | `StormHubPage` · row `result`/`stormResult` | **giữ** placeholder + sub · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/thien-tai` | cùng `StormHubPage` | cùng 1 nút nếu hàng có · giữ placeholder |
| **PH-LIST** | `/cuc/thien-tai/ket-qua` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/thien-tai/ket-qua` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-storm-result` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/thien-tai) row result [LOOKUP stormResult · stormResultSub · data-placeholder=1 · placeholder]
  · tap = no-op (cấm Nav /cuc/thien-tai/ket-qua P1)
PH-HUB-TWIN (/hoat-dong/thien-tai) cùng 1 nút nếu hàng có · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-STORM-RESULT-API · GAP-PH-DOMAIN-MAP)
PH-STD alias /web-rmms-ph-storm-result → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling doc/forecast/work — Out (1 nút / task)
NOTE-OLD-ROUTE: bare legacy activity routes from hub Out
NOTE-LABEL-SHEET: tờ «Kết quả phòng chống thiên tai» vs LOOKUP stormResult=«Kết quả» → giữ LOOKUP keys
```

### ROUTE-ALIAS (RESOLVED — hub-focus)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/thien-tai` · list `/ket-qua` **deferred** |
| Std alias | `/web-rmms-ph-storm-result` → **hub-focus stub** (review) · **không** = product list |
| Twin | hub twin giữ placeholder · twin list deferred |
| Dev | **không** mount list P1 · **không** wire Nav trên `result` · stub alias OK · optional `feature=` meta + focus map |

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.result | Placeholder card | LOOKUP `stormResult` · row `result` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.resultSub | Text RO | LOOKUP `stormResultSub` · **giữ** trên đúng nút này |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.doc / forecast / work | — | peers storm-* · **OUT** · **cấm** đụng |

### B — List (PH-LIST · TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **N/A P1** · **cấm** fake rows / mock SSOT · **cấm** bind disasters |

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
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `stormResult` · `stormResultSub` · `placeholder` · **cấm** hardcode VN mới |
| hub.result | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.resultSub | Text RO LOOKUP | giữ dòng phụ tờ |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| hub.doc / forecast / work | — | **OUT** |
| list.* | **none P1** | **cấm** bind `GET …/report/disasters` as storm-result |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent StormResult* |
| Nearest cite only | `GET …/report/disasters` · Mobile proxy · web-bff cite · `rpt-thien-tai` | evidence GAP · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — **không** tự approve Live bind · chờ API kết quả ứng phó đúng (user/SA).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-storm-result` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | List deferred | STD alias | Auth | Public
PH-HUB/TWIN: StormHub · row result focus · stormResult + stormResultSub + placeholder · data-placeholder=1 · tap no Nav
sibling doc/forecast/work: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list / disasters rows
PH-STD: alias note hub-focus stub
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent StormResult* · Kind B · write · alert · bind disasters · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Live bind | **none P1** |
| Nearest cite only | `GET mobile-bff/api/v1/report/disasters` (báo cáo disasters ≠ kết quả ứng phó riêng) |
| Web BFF cite | `GET web-bff/api/v1/report/disasters` · **cấm** client MFE Mobile |
| DOMAIN-MAP cite | `rpt-thien-tai` · **GAP** slug `web-rmms-ph-storm-result` |
| Hub Nav | **none** trên `result` P1 |
| Auth | `/dang-nhap?next=` khi cần |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent StormResult*.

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
| LIST-AC-01..05 surface | **PASS** (cite PO hub-placeholder) |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-STORM-RESULT-API | **giữ** placeholder · **cấm** invent · **cấm** bind disasters as storm-result · chờ API kết quả ứng phó | SA/BE |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug khi có storm-result API · cite `rpt-thien-tai` / disasters gần nhất ≠ storm-result · Mobile MFE | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std `/web-rmms-ph-storm-result` = hub-focus stub P1 · **không** mount list | Dev stub OK · **cấm** Nav |
| NOTE-PEER-SIBLING | Out · **cấm** đụng hàng `doc`/`forecast`/`work` | CLOSED Design |
| NOTE-NEAR-DISASTERS | disasters cite only · ≠ kết quả ứng phó | CLOSED Design |
| NOTE-LABEL-SHEET | giữ LOOKUP `stormResult` · **cấm** hardcode tờ title | CLOSED Design |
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

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T19:15:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
