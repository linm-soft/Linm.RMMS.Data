# Design — web-rmms-ph-accept

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-accept` |
| title | Nghiệm thu |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_79fae270`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **không** ERP Modal/Slideout Kind B · **không** write P1 · master = no demo |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone list · Kind B **N/A** · Leave **N/A** dirty · cite PO G1–G10 |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| mfeStdRoute | `/web-rmms-ph-accept` (**alias** → product list) |
| productRoute | list `/cuc/nghiem-thu/danh-sach` · detail `/cuc/nghiem-thu/danh-sach/:id` |
| hubRoute | `/cuc/nghiem-thu` |
| twinHub | `/hoat-dong/nghiem-thu` · twin list `/hoat-dong/nghiem-thu/danh-sach` nếu hàng có |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Patrol `patrol/nghiem-thu` · cite Auth · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-accept-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-accept-real-data.md` · §A+§B PASS · Live GET |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T16:55:00.000Z` |
| taskId | `task_79fae270` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` |
| sourceFormReady | **yes** (Live GET patrol/nghiem-thu + optional {id} RO · §B) |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhAccept* controller/DTO · POST/PUT/DELETE P1 · giữ `placeholder` / «Chưa có màn hình.» trên hàng `accept` đã wire · đụng sibling `acceptPay` · mock/demo SSOT list · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS bắt · implement map · bare `/nghiem-thu` từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-accept.md` | feature CTX · hash `feff5fd7…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-accept-{control-hint,real-data}.md` | inventory + §B Live |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live list RO · G1–G10 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `web-rmms-nghiem-thu` · Status/ResultCode · AcceptHubPage | List+Detail RO cite · write Out |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title LOOKUP `acceptList`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `AcceptHubPage` `/cuc/nghiem-thu` (+ twin) · hàng `accept` · **giữ** `acceptList`+`acceptListSub` · **bỏ** `placeholder` / pending · **Nav** → list |
| List | Live GET `patrol/nghiem-thu?search&page&pageSize` · rows code/route/status/result(+inspectedAt) · empty/error toast |
| Detail | NghiemThuDto RO · back → list |
| Leave | **N/A** dirty (no write) · **cấm** native alert |
| GPS / Map | **không** · peer NT write/GPS **cite only** |
| Out | `acceptPay` · invent PhAccept* · write · Kind B · bare `/nghiem-thu` từ hub |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/nghiem-thu` | `AcceptHubPage` · hàng `accept` | **bỏ** pending · Nav → `/cuc/nghiem-thu/danh-sach` |
| **PH-TWIN** | `/hoat-dong/nghiem-thu` | cùng hub | cùng key · Nav twin list nếu hàng có |
| **PH-01** | `/cuc/nghiem-thu/danh-sach` top | back + title | back → hub · title = LOOKUP `acceptList` |
| **PH-02** | search | Text/Search | query `search` reload GET |
| **PH-03** | list | ListRow + Pager | Live GET · code/route/status/result(+inspectedAt) |
| **PH-04** | empty/error | Empty + retry | empty catalog · toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/cuc/nghiem-thu/danh-sach/:id` |
| **PH-10** | `/cuc/nghiem-thu/danh-sach/:id` | Detail RO | back → list · NghiemThuDto RO · **cấm** save CTA |
| **PH-STD** | `/web-rmms-ph-accept` | alias | **→ product list** (GAP-PH-ROUTE-ALIAS chốt) |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/nghiem-thu/danh-sach` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/nghiem-thu) accept [LOOKUP acceptList+acceptListSub · drop placeholder] → /cuc/nghiem-thu/danh-sach
PH-TWIN (/hoat-dong/nghiem-thu) cùng nút → /hoat-dong/nghiem-thu/danh-sach nếu hàng có
PH-01 back → hub · title acceptList
PH-02 search → GET ?search=
PH-03 rows code/route/status/result(+inspectedAt) + pager · GET patrol/nghiem-thu
PH-04 empty / error toast+retry
PH-05 row → /cuc/nghiem-thu/danh-sach/:id
PH-10 detail RO · back list
PH-STD alias /web-rmms-ph-accept → mount/redirect product list
PH-AUTH: /dang-nhap?next=/cuc/nghiem-thu/danh-sach
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling acceptPay — Out (1 nút / task)
NOTE-OLD-ROUTE: bare /nghiem-thu from hub Out
```

### ROUTE-ALIAS (RESOLVED)

| | |
|--|--|
| Canonical product | `/cuc/nghiem-thu/danh-sach` (+ `/:id`) |
| Std alias | `/web-rmms-ph-accept` → **same list page** (redirect or parallel mount) |
| Twin | `/hoat-dong/nghiem-thu/danh-sach` nếu hub twin có hàng |
| Dev | mount list(+detail) · wire hub Nav · **cấm** để alias = hub-focus stub only · **cấm** bare `/nghiem-thu` từ hub |

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.accept | Button/Nav | LOOKUP `acceptList`/`acceptListSub` · → `/cuc/nghiem-thu/danh-sach` · **bỏ** placeholder trên hàng đã wire |
| hub.twin | Button/Nav | cùng keys · → twin list nếu hàng có |
| hub.pay | — | `acceptPay` · **Out** · không wire |

### B — List (PH-01…05)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/nghiem-thu` |
| pageTitle | Text RO | copy LOOKUP `acceptList` |
| search | Text/Search | server `search` · reload GET |
| listRow | ListRow | code · route/routeName · status · resultCode · inspectedAt |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | NghiemThuDto RO fields |
| detailBack | Button/Nav | → list · giữ search/page |
| map/gps | — | **không** · peer cite only |
| write | — | **OUT** P1 |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `acceptList` · `acceptListSub` · **cấm** hardcode VN mới |
| hub.accept | Nav product list | **remove** placeholder / pending line · **giữ** sub LOOKUP |
| hub.pay | — | **OUT** |
| list / search / pager | `GET mobile-bff/api/v1/patrol/nghiem-thu?search&page&pageSize` | Live · **cấm** mock |
| list.status / result | item.Status · item.ResultCode | peer codes draft/in_progress/done/cancelled · pass/fail/deduct |
| detail.* | `GET …/patrol/nghiem-thu/{id}` | RO only |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 |
| Map / GPS | — | **OUT** · peer cite only |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-TWIN · PH-01…05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-accept` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub wire | Twin hub | List loaded | Empty | Error toast | Search | Detail RO | Auth gate | Public keep
PH-HUB: tile accept focus · acceptList+Sub · drop placeholder · tap → list · acceptPay dim Out
PH-TWIN: cùng nút · twin list note
PH-01…05: search · rows · pager · empty/error toast
PH-10: NghiemThuDto RO
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent PhAccept* · Kind B · write · alert · acceptPay wire · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| List | `GET mobile-bff/api/v1/patrol/nghiem-thu?search&page&pageSize` |
| Detail | `GET mobile-bff/api/v1/patrol/nghiem-thu/{id}` |
| Hub Nav | client route `/cuc/nghiem-thu/danh-sach` (+ twin) |
| Auth | `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent PhAccept*.  
Empty → PH-04 · error/503 → toast in-app · **cấm** `window.alert`.

## 7. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **N/A** (no write) |
| DES-GRID / filter-bar / DES-RPT | **N/A** phone list |
| real_view_parity | **v1** |
| ROUTE-ALIAS chốt | **PASS** (alias → product list) |
| 1 nút · drop placeholder · giữ Sub · Live RO | **PASS** |
| G1–G10 surface | **PASS** (cite PO) |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug `web-rmms-ph-accept` · Patrol `nghiem-thu` · Mobile MFE · **cấm** invent controller | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std alias → product `/cuc/nghiem-thu/danh-sach` (+ `/:id`) | Dev mount |
| NOTE-PEER-PAY | Out · **cấm** wire `acceptPay` | CLOSED Design |
| NOTE-OLD-ROUTE | bare `/nghiem-thu` từ hub Out · product = `/cuc/nghiem-thu/danh-sach` | CLOSED Design |
| NOTE-PEER-WRITE | write / media / GPS form Out P1 · peer `web-rmms-nghiem-thu` | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · Live bind · real_view_parity v1 · **cấm** paste HTML |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T16:55:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=yes`
