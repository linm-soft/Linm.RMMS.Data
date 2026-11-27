# Design — web-rmms-ph-storm-doc

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-doc` |
| title | Văn bản chỉ đạo |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_89690e68`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · Live list **none P1** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone hub-placeholder · Kind B **N/A** · Leave **N/A** dirty · cite PO G1–G10 |
| real_view_parity | **v1** (hub placeholder parity · **không** fake list) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| mfeStdRoute | `/web-rmms-ph-storm-doc` (alias review · hub-focus stub) · product hub = `/cuc/thien-tai` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/van-ban` **deferred P1** |
| twinHub | `/hoat-dong/thien-tai` · twin list `/hoat-dong/thien-tai/van-ban` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/official-docs` (≠ storm-doc) · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-storm-doc-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-storm-doc-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` · Live **none** (không tự approve Live bind) |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T17:55:38.995Z` |
| taskId | `task_89690e68` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` |
| sourceFormReady | **no** |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent StormDoc* controller/DTO · POST/PUT/DELETE · bind `GET report/official-docs` as VB chỉ đạo TT · mở `/cuc/thien-tai/van-ban` P1 · Nav / InAppLink trên hàng `doc` · mock/fake list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling `forecast`/`work`/`result` · bare legacy activity routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-storm-doc.md` | feature CTX · hash `0bf65d42…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-storm-doc-{control-hint,real-data}.md` | inventory + §B · GAP storm-doc API |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder + sub · G1–G10 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | storm-forecast / storm-work / storm-result cùng hub · **khác scope** · **cấm** đụng |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title hub thiên tai) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `StormHubPage` `/cuc/thien-tai` (+ twin `/hoat-dong/thien-tai`) · hàng `doc` / LOOKUP `stormDoc` + `stormDocSub` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/thien-tai/van-ban` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer cite only |
| Out | hàng `forecast`/`work`/`result` · invent StormDoc* · Live GET bind · official-docs as storm-doc |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/thien-tai` | `StormHubPage` · row `doc`/`stormDoc` | **giữ** placeholder + sub · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/thien-tai` | cùng `StormHubPage` | cùng 1 nút nếu hàng có · giữ placeholder |
| **PH-LIST** | `/cuc/thien-tai/van-ban` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/thien-tai/van-ban` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-storm-doc` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/thien-tai) row doc [LOOKUP stormDoc · stormDocSub · data-placeholder=1 · placeholder]
  · tap = no-op (cấm Nav /cuc/thien-tai/van-ban P1)
PH-HUB-TWIN (/hoat-dong/thien-tai) cùng 1 nút nếu hàng có · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-STORM-DOC-API · GAP-PH-DOMAIN-MAP)
PH-STD alias /web-rmms-ph-storm-doc → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling forecast/work/result — Out (1 nút / task)
NOTE-OLD-ROUTE: bare legacy activity routes from hub Out
```

### ROUTE-ALIAS (RESOLVED — hub-focus)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/thien-tai` · list `/van-ban` **deferred** |
| Std alias | `/web-rmms-ph-storm-doc` → **hub-focus stub** (review) · **không** = product list |
| Twin | hub twin giữ placeholder · twin list deferred |
| Dev | **không** mount list P1 · **không** wire Nav trên `doc` · stub alias OK |

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.doc | Placeholder card | LOOKUP `stormDoc` · row `doc` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.docSub | Text RO | LOOKUP `stormDocSub` · **giữ** trên đúng nút này |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.forecast / work / result | — | peers storm-* · **OUT** · **cấm** đụng |

### B — List (PH-LIST · TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **N/A P1** · **cấm** fake rows / mock SSOT · **cấm** bind official-docs |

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
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `stormDoc` · `stormDocSub` · `placeholder` · **cấm** hardcode VN mới |
| hub.doc | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.docSub | Text RO LOOKUP | giữ dòng phụ tờ |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| hub.forecast / work / result | — | **OUT** |
| list.* | **none P1** | **cấm** bind `GET …/report/official-docs` as storm-doc |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent StormDoc* |
| Nearest cite only | `GET …/report/official-docs` · Mobile proxy · web-bff cite | evidence GAP · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — **không** tự approve Live bind · chờ API VB chỉ đạo thiên tai đúng (user/SA).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-storm-doc` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | List deferred | STD alias | Auth | Public
PH-HUB/TWIN: StormHub · row doc focus · stormDoc + stormDocSub + placeholder · data-placeholder=1 · tap no Nav
sibling forecast/work/result: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list / official-docs rows
PH-STD: alias note hub-focus stub
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent StormDoc* · Kind B · write · alert · bind official-docs · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Live bind | **none P1** |
| Nearest cite only | `GET mobile-bff/api/v1/report/official-docs` (công văn chung ≠ VB chỉ đạo TT) |
| Web BFF cite | `GET web-bff/api/v1/report/official-docs` · **cấm** client MFE Mobile |
| Hub Nav | **none** trên `doc` P1 |
| Auth | `/dang-nhap?next=` khi cần |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent StormDoc*.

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
| G1–G10 surface | **PASS** (cite PO hub-placeholder) |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-STORM-DOC-API | **giữ** placeholder · **cấm** invent · **cấm** bind official-docs as storm-doc · chờ API VB chỉ đạo TT | SA/BE |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug khi có storm-doc API · cite Report gần nhất ≠ storm-doc · Mobile MFE | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std `/web-rmms-ph-storm-doc` = hub-focus stub P1 · **không** mount list | Dev stub OK · **cấm** Nav |
| NOTE-PEER-SIBLING | Out · **cấm** đụng hàng `forecast`/`work`/`result` | CLOSED Design |
| NOTE-NEAR-OFFICIAL | official-docs cite only · ≠ VB chỉ đạo TT | CLOSED Design |
| NOTE-OLD-ROUTE | bare legacy activity routes từ hub Out | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| Live bind | **none** · `sourceFormReady=no` · **cấm** tự approve Live web bind |
| handoff | SA · zone ids · control-map · real_view_parity v1 · Live none · **cấm** paste HTML · **cấm** Live list P1 |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T17:55:38.995Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
