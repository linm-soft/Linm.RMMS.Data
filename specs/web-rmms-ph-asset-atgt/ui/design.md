# Design — web-rmms-ph-asset-atgt

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-atgt` |
| title | Hệ thống ATGT |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_dcbe4dae`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · Live list **none P1** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone hub · Kind B **N/A** · Leave **N/A** dirty |
| real_view_parity | **v1** (hub placeholder parity · **không** fake list) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-asset-atgt` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-atgt` |
| mfeStdRoute | `/web-rmms-ph-asset-atgt` (alias review · hub-focus stub) · product hub = `/cuc/tai-san` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/he-thong-atgt` **deferred P1** |
| twinHub | `/hoat-dong/tai-san` · twin list `/hoat-dong/tai-san/he-thong-atgt` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Asset `road-assets` · Integration `asset-types` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-asset-atgt-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-asset-atgt-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T07:05:00.000Z` |
| taskId | `task_dcbe4dae` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhAssetAtgt* controller/DTO · POST/PUT/DELETE · gán mã `asset-types` · mở `/he-thong-atgt` P1 · Nav InAppLink trên tile `atgt` · mock/fake list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling placeholders · nhầm `integration/road-routes` (ph-net) · nhầm Safety hub `/cuc/atgt` · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-asset-atgt.md` | feature CTX · hash `5a21fa70…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-asset-atgt-{control-hint,real-data}.md` | inventory + §B · GAP type code |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder + sub |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title key `assetTitle`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | AssetHub `/cuc/tai-san` (+ twin `/hoat-dong/tai-san`) · tile `atgt` / LOOKUP `assetAtgt` + `assetAtgtSub` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/tai-san/he-thong-atgt` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer `/ban-do` cite only |
| Out | road/bridge/tunnel/culvert/other/search · invent PhAssetAtgt* · Live GET bind · gán mã loại · Safety `/cuc/atgt` |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/tai-san` | `AssetHubPage` · tile `atgt`/`assetAtgt` | **giữ** placeholder + sub · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/tai-san` | cùng `AssetHubPage` | cùng 1 nút · giữ placeholder |
| **PH-LIST** | `/cuc/tai-san/he-thong-atgt` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/tai-san/he-thong-atgt` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-asset-atgt` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token · hub `/cuc/tai-san` public cite |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate · hub cuc public |

### IA

```
PH-HUB (/cuc/tai-san) tile atgt [LOOKUP assetAtgt · assetAtgtSub · data-placeholder=1 · placeholder]
  · tap = no-op (cấm Nav /he-thong-atgt P1)
PH-HUB-TWIN (/hoat-dong/tai-san) cùng 1 nút · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API)
PH-STD alias /web-rmms-ph-asset-atgt → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
siblings road/bridge/tunnel/culvert/other/search — Out (1 nút / task)
≠ ph-net road-routes · ≠ Safety hub /cuc/atgt
```

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.assetAtgt | Placeholder card | LOOKUP `assetAtgt` · tile `atgt` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.assetAtgtSub | Text RO | LOOKUP `assetAtgtSub` «(biển báo, hộ lan, ...)» · **giữ** trên đúng nút này |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.siblings | — | road/bridge/tunnel/culvert/other/search · **Out** · không đụng |

### B — List (PH-LIST · TWIN) — deferred

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **N/A P1** · **cấm** fake rows / mock SSOT |

### C — Detail — Out P1

| id | controlHint | note |
|----|-------------|------|
| detail.* | — | **Out** |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=<path>` khi surface cần token |
| public.keep | — | `/cuc` + hotline · hub `/cuc/tai-san` public cite · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `assetAtgt` · `assetAtgtSub` · `placeholder` · **cấm** hardcode VN mới |
| hub.assetAtgt | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.assetAtgtSub | Text RO LOOKUP | giữ dòng phụ tờ |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| list.* | **none P1** | **cấm** bind `GET …/asset/road-assets` · **cấm** gán `type=` |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent PhAssetAtgt* |
| Nearest cite only | `GET …/integration/asset-types` · `GET …/asset/road-assets` | evidence GAP · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — user/SA xác nhận mã loại trước khi bind list (không tự approve Live).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-asset-atgt` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
PH-HUB/TWIN: TileGrid · tile atgt focus · assetAtgt + assetAtgtSub + placeholder · data-placeholder=1 · tap no Nav
siblings: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list
PH-STD: alias note hub-focus stub
PH-AUTH: login next= note
PH-PUBLIC: keep /cuc + hotline
cấm: mock road-assets rows · gán mã loại · road-routes · Safety /cuc/atgt
```

## 6. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-ASSET-TYPE-CODE | **cấm** gán mã «Hệ thống ATGT» · giữ placeholder đến khi SA/BE có mã khớp | SA/BE |
| GAP-PH-LIST-API | list `/he-thong-atgt` deferred · nearest `road-assets?type=` khi có mã · **cấm** invent controller · **cấm** mở list P1 | SA · Dev **không** Nav |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row khi Live sẵn · cite Asset+Integration · **cấm** invent PhAssetAtgt* | SA |
| GAP-PH-ROUTE-ALIAS | std `/web-rmms-ph-asset-atgt` = hub-focus review stub (P1) · **không** = list product | Dev mount stub OK |
| NOTE-≠-PH-NET | `road-routes` = ph-net only | CLOSED |
| NOTE-≠-SAFETY-HUB | `/cuc/atgt` · `/hoat-dong/atgt` = hub An toàn GT (root) · **khác** nút tài sản này | CLOSED |
| NOTE-SIBLING | Out · **cấm** đụng placeholder khác | CLOSED |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 7. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · real_view_parity v1 · **cấm** paste HTML · **cấm** Live list P1 |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T07:05:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
