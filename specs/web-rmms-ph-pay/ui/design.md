# Design — web-rmms-ph-pay

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-pay` |
| title | Thanh toán |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_2c5c9f70`) |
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
| peerStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| mfeStdRoute | `/web-rmms-ph-pay` (alias review · hub-focus stub) · product hub = `/cuc/nghiem-thu` |
| productRoute | hub `/cuc/nghiem-thu` · list `/cuc/nghiem-thu/thanh-toan` **deferred P1** |
| twinHub | `/hoat-dong/nghiem-thu` · twin list `/hoat-dong/nghiem-thu/thanh-toan` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Contract `contract/contracts` (≠ pay) · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-pay-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-pay-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T10:35:00.000Z` |
| taskId | `task_2c5c9f70` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |
| sourceFormReady | **no** |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhPay* controller/DTO · POST/PUT/DELETE · bind `GET contract/contracts` as pay · mở `/cuc/nghiem-thu/thanh-toan` P1 · Nav / InAppLink trên hàng `pay` · mock/fake list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling `accept` · bare `/nghiem-thu` từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-pay.md` | feature CTX · hash `cc30d736…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-pay-{control-hint,real-data}.md` | inventory + §B · GAP pay API |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder + sub · G1–G10 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `web-rmms-ph-accept` cùng hub · **khác scope** · **cấm** đụng |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title hub nghiệm thu) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `AcceptHubPage` `/cuc/nghiem-thu` (+ twin `/hoat-dong/nghiem-thu`) · hàng `pay` / LOOKUP `acceptPay` + `acceptPaySub` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/nghiem-thu/thanh-toan` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer cite only |
| Out | hàng `accept` · invent PhPay* · Live GET bind · contracts as pay |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/nghiem-thu` | `AcceptHubPage` · row `pay`/`acceptPay` | **giữ** placeholder + sub · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/nghiem-thu` | cùng `AcceptHubPage` | cùng 1 nút nếu hàng có · giữ placeholder |
| **PH-LIST** | `/cuc/nghiem-thu/thanh-toan` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/nghiem-thu/thanh-toan` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-pay` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/nghiem-thu) row pay [LOOKUP acceptPay · acceptPaySub · data-placeholder=1 · placeholder]
  · tap = no-op (cấm Nav /cuc/nghiem-thu/thanh-toan P1)
PH-HUB-TWIN (/hoat-dong/nghiem-thu) cùng 1 nút nếu hàng có · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-PAY-API · GAP-PH-DOMAIN-MAP)
PH-STD alias /web-rmms-ph-pay → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling accept — Out (1 nút / task · peer web-rmms-ph-accept)
NOTE-OLD-ROUTE: bare /nghiem-thu from hub Out
```

### ROUTE-ALIAS (RESOLVED — hub-focus)

| | |
|--|--|
| Canonical product P1 | hub `/cuc/nghiem-thu` · list `/thanh-toan` **deferred** |
| Std alias | `/web-rmms-ph-pay` → **hub-focus stub** (review) · **không** = product list |
| Twin | hub twin giữ placeholder · twin list deferred |
| Dev | **không** mount list P1 · **không** wire Nav trên `pay` · stub alias OK |

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.pay | Placeholder card | LOOKUP `acceptPay` · row `pay` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.paySub | Text RO | LOOKUP `acceptPaySub` · **giữ** trên đúng nút này |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.accept | — | peer `web-rmms-ph-accept` · **OUT** · **cấm** đụng |

### B — List (PH-LIST · TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **N/A P1** · **cấm** fake rows / mock SSOT · **cấm** bind contracts |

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
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `acceptPay` · `acceptPaySub` · `placeholder` · **cấm** hardcode VN mới |
| hub.pay | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.paySub | Text RO LOOKUP | giữ dòng phụ tờ |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| hub.accept | — | **OUT** |
| list.* | **none P1** | **cấm** bind `GET …/contract/contracts` as pay |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent PhPay* |
| Nearest cite only | `GET …/contract/contracts` · Mobile proxy · web-bff cite | evidence GAP · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — **không** tự approve Live bind · chờ API thanh toán đúng (user/SA).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-pay` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub | Twin | List deferred | STD alias | Auth | Public
PH-HUB/TWIN: AcceptHub · row pay focus · acceptPay + acceptPaySub + placeholder · data-placeholder=1 · tap no Nav
sibling accept: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list / contracts rows
PH-STD: alias note hub-focus stub
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent PhPay* · Kind B · write · alert · bind contracts · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Live bind | **none P1** |
| Nearest cite only | `GET mobile-bff/api/v1/contract/contracts` (hợp đồng ≠ thanh toán) |
| Web BFF cite | `GET web-bff/api/v1/contract/contracts` · **cấm** client MFE Mobile |
| Hub Nav | **none** trên `pay` P1 |
| Auth | `/dang-nhap?next=` khi cần |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent PhPay*.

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
| GAP-PH-PAY-API | **giữ** placeholder · **cấm** invent · **cấm** bind contracts as pay · chờ API hồ sơ/KL/thanh toán | SA/BE |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug khi có pay API · cite Contract gần nhất ≠ pay · Mobile MFE | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std `/web-rmms-ph-pay` = hub-focus stub P1 · **không** mount list | Dev stub OK · **cấm** Nav |
| NOTE-PEER-ACCEPT | Out · **cấm** đụng hàng `accept` | CLOSED Design |
| NOTE-NEAR-CONTRACT | contracts cite only · ≠ pay | CLOSED Design |
| NOTE-OLD-ROUTE | bare `/nghiem-thu` từ hub Out | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · real_view_parity v1 · Live none · **cấm** paste HTML · **cấm** Live list P1 |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T10:35:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
