# Design — web-rmms-ph-asset-search

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-search` |
| title | Tra cứu, thống kê tài sản |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_d9bf6855`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **không** ERP Modal/Slideout Kind B · **không** write P1 · master = no demo |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** · NOTE-STAT chart/stat **out P1** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone list · Kind B **N/A** · Leave **N/A** dirty |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| mfeStdRoute | `/web-rmms-ph-asset-search` (**alias** → product list) |
| productRoute | list `/cuc/tai-san/tra-cuu` · detail `/cuc/tai-san/tra-cuu/:id` |
| twinHub | `/hoat-dong/tai-san` · twin list `/hoat-dong/tai-san/tra-cuu` nếu hàng có |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Asset `road-assets` · cite Auth · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-asset-search-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-asset-search-real-data.md` · §A+§B PASS · Live GET |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T08:05:00.000Z` |
| taskId | `task_d9bf6855` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` |
| sourceFormReady | **yes** (Live `road-assets` cite §B) |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent AssetSearch* controller/DTO · POST/PUT/DELETE P1 · giữ `placeholder` trên hàng `assetSearch` đã wire · đụng sibling placeholders · mock/demo SSOT list · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · `navigator.geolocation` · implement map · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff · chart/stat API P1.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-asset-search.md` | feature CTX · hash `946c753b…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-asset-search-{control-hint,real-data}.md` | inventory + §B Live |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live list+search · AC-L*/AC-D* |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `web-rmms-asset-list` | List+Detail RO shape cite |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title LOOKUP `assetSearch`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | AssetHub `/cuc/tai-san` (+ twin) · hàng `assetSearch` · **bỏ** `data-placeholder` / dòng placeholder · **Nav** → list |
| List | Live GET search/list · Code/Type/Route · pager · empty/error toast |
| Detail | RO DTO · back → list · Lat/Lng display-only hide-null |
| Leave | **N/A** dirty (no write) · **cấm** native alert |
| GPS / Map | **không** capture · Lat/Lng RO · peer `/gis?focus=` **cite only** |
| Out | sibling placeholders · invent AssetSearch* · write · chart/stat · Kind B |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/tai-san` | `AssetHubPage` · `assetSearch` | **bỏ** placeholder · Nav → `/cuc/tai-san/tra-cuu` |
| **PH-TWIN** | `/hoat-dong/tai-san` | cùng hub | cùng key · Nav twin list nếu hàng có |
| **PH-01** | `/cuc/tai-san/tra-cuu` top | back + title | back → hub · title = LOOKUP `assetSearch` |
| **PH-02** | search | Text/Search | query `search` reload GET |
| **PH-03** | list | ListRow + Pager | Code/Type/Route · `page`/`pageSize` |
| **PH-04** | empty/error | Empty + retry | toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/cuc/tai-san/tra-cuu/:id` |
| **PH-10** | `/cuc/tai-san/tra-cuu/:id` | Detail RO | back → list · fields DTO RO |
| **PH-STD** | `/web-rmms-ph-asset-search` | alias | **→ product list** (GAP-PH-ROUTE-ALIAS chốt) |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/tai-san/tra-cuu` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/tai-san) assetSearch [LOOKUP · drop placeholder] → /cuc/tai-san/tra-cuu
PH-TWIN (/hoat-dong/tai-san) cùng nút → /hoat-dong/tai-san/tra-cuu nếu hàng có
PH-01 back → hub · title assetSearch
PH-02 search → GET road-assets?search
PH-03 rows Code/Type/Route + pager
PH-04 empty / error toast+retry
PH-05 row → /cuc/tai-san/tra-cuu/:id
PH-10 detail RO · back list · Lat/Lng hide-null · map cite only
PH-STD alias /web-rmms-ph-asset-search → mount/redirect product list
PH-AUTH: /dang-nhap?next=/cuc/tai-san/tra-cuu
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
siblings road/bridge/… — Out (1 nút / task)
NOTE-STAT: chart/stat out P1
```

### ROUTE-ALIAS (RESOLVED)

| | |
|--|--|
| Canonical product | `/cuc/tai-san/tra-cuu` (+ `/:id`) |
| Std alias | `/web-rmms-ph-asset-search` → **same list page** (redirect or parallel mount) |
| Twin | `/hoat-dong/tai-san/tra-cuu` nếu hub twin có hàng |
| Dev | mount list(+detail) · wire hub Nav · **cấm** để alias = hub-focus stub only |

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.assetSearch | Button/Nav | LOOKUP `assetSearch` · → `/cuc/tai-san/tra-cuu` · **bỏ** placeholder trên hàng đã wire |
| hub.twin | Button/Nav | cùng key · → twin list nếu hàng có |
| hub.siblings | — | road/bridge/tunnel/culvert/atgt/other · **Out** · không đụng |

### B — List (PH-01…05)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/tai-san` |
| pageTitle | Text RO | copy LOOKUP `assetSearch` |
| search | Text/Search | Live `search` query |
| listRow | ListRow | Code · Type · Route |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | Code/Type/Route/KmFrom/KmTo/Lat/Lng · hide-null KmTo/Lat/Lng |
| detailBack | Button/Nav | → list |
| map | — | peer `/gis?focus=` **cite only** · **không** implement |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/tai-san/tra-cuu` |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | key `assetSearch` · **cấm** hardcode VN mới |
| hub.assetSearch | Nav product list | **remove** `data-placeholder` / placeholder line |
| list.search / rows / pager | `GET mobile-bff/api/v1/asset/road-assets?search&page&pageSize` | Live · **cấm** mock SSOT |
| detail.* | `GET …/asset/road-assets/{id}` | RO only |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 |
| Chart/stat | — | **OUT** P1 (NOTE-STAT) |
| Map | cite `/gis?focus=` | **không** bind MapService |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-TWIN · PH-01…05 · PH-10 · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-asset-search` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub wire | Twin hub | List loaded | Empty | Error toast | Search | Detail RO | Auth gate | Public keep
PH-HUB: tile assetSearch focus · drop placeholder · tap → list
PH-TWIN: cùng nút · twin list note
PH-01…05: search · rows · pager · empty/error toast
PH-10: RO fields · hide-null · map cite note
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent AssetSearch* · Kind B · write · alert · sibling wire
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| List/search | `GET mobile-bff/api/v1/asset/road-assets?search&page&pageSize` |
| Detail | `GET mobile-bff/api/v1/asset/road-assets/{id}` |
| Hub Nav | client route `/cuc/tai-san/tra-cuu` (+ twin) |
| Auth | `/dang-nhap?next=/cuc/tai-san/tra-cuu` |
| Map | cite only `/gis?focus={id}` |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent AssetSearch*.  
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
| 1 nút · drop placeholder · Live RO | **PASS** |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug `web-rmms-ph-asset-search` · Asset `road-assets` · Mobile MFE · **cấm** invent controller | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std alias → product `/cuc/tai-san/tra-cuu` (+ `/:id`) | Dev mount |
| NOTE-STAT | P1 = list+search only · chart/stat out | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |
| NOTE-SUB | giữ nhãn `assetSearch` · bỏ placeholder khi wire · **cấm** hardcode sub | CLOSED |
| NOTE-SIBLING | Out · **cấm** đụng placeholder khác | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · Live bind · real_view_parity v1 · **cấm** paste HTML |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T08:05:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=yes`
