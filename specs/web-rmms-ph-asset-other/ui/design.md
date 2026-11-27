# Design — web-rmms-ph-asset-other

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-other` |
| title | Tài sản khác |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_dc98987f`) |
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
| peerStdUrl | `http://localhost:9301/web-rmms-ph-asset-other` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-other` |
| mfeStdRoute | `/web-rmms-ph-asset-other` (alias review · hub-focus stub) · product hub = `/cuc/tai-san` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/khac` **deferred P1** |
| twinHub | `/hoat-dong/tai-san` · twin list `/hoat-dong/tai-san/khac` **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Asset `road-assets` · Integration `asset-types` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-asset-other-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-asset-other-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T07:28:00.000Z` |
| taskId | `task_dc98987f` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhAssetOther* controller/DTO · POST/PUT/DELETE · gán mã `asset-types` · mở `/cuc/tai-san/khac` P1 · Nav InAppLink trên tile `other` · mock/fake list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · đụng sibling placeholders · nhầm `integration/road-routes` (ph-net) · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-asset-other.md` | feature CTX · hash `269c7c51…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-asset-other-{control-hint,real-data}.md` | inventory + §B · GAP type code |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder + sub |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title key `assetTitle`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | AssetHub `/cuc/tai-san` (+ twin `/hoat-dong/tai-san`) · tile `other` / LOOKUP `assetOther` + `assetOtherSub` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** `to=` / Nav P1 |
| List | **Out P1** — `/cuc/tai-san/khac` deferred · **cấm** fake list rows |
| Detail | **Out P1** |
| Leave | **N/A** dirty (no write) · errors N/A hub · **cấm** native alert |
| GPS / Map | **không** · peer `/ban-do` cite only |
| Out | road/bridge/tunnel/culvert/atgt/search · invent PhAssetOther* · Live GET bind · gán mã loại |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/tai-san` | `AssetHubPage` · tile `other`/`assetOther` | **giữ** placeholder + sub · **không** Nav |
| **PH-HUB-TWIN** | `/hoat-dong/tai-san` | cùng `AssetHubPage` | cùng 1 nút · giữ placeholder |
| **PH-LIST** | `/cuc/tai-san/khac` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/tai-san/khac` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-asset-other` | alias review | hub-focus stub · **không** = Live list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | khi surface cần token · hub `/cuc/tai-san` public cite |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate · hub cuc public |

### IA

```
PH-HUB (/cuc/tai-san) tile other [LOOKUP assetOther · assetOtherSub · data-placeholder=1 · placeholder]
  · tap = no-op (cấm Nav /cuc/tai-san/khac P1)
PH-HUB-TWIN (/hoat-dong/tai-san) cùng 1 nút · giữ placeholder
PH-LIST / PH-LIST-TWIN — deferred (GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API)
PH-STD alias /web-rmms-ph-asset-other → hub-focus review (không mở list)
PH-AUTH: /dang-nhap?next= khi surface cần auth
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
siblings road/bridge/tunnel/culvert/atgt/search — Out (1 nút / task)
≠ ph-net road-routes
```

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.assetOther | Placeholder card | LOOKUP `assetOther` · tile `other` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.assetOtherSub | Text RO | LOOKUP `assetOtherSub` «(bến, tránh, kè, ...)» · **giữ** trên đúng nút này |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.siblings | — | road/bridge/tunnel/culvert/atgt/search · **Out** · không đụng |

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
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `assetOther` · `assetOtherSub` · `placeholder` · **cấm** hardcode VN mới |
| hub.assetOther | **giữ** placeholder · **no** route | `data-placeholder="1"` · không `to=` |
| hub.assetOtherSub | Text RO LOOKUP | giữ dòng phụ tờ |
| hub.placeholder | Text RO LOOKUP | giữ «Chưa có màn hình.» |
| list.* | **none P1** | **cấm** bind `GET …/asset/road-assets` · **cấm** gán `type=` |
| auth | session · login `next=` | Mobile.Bff khi cần |
| Write | — | **OUT** P1 · **cấm** invent PhAssetOther* |
| Nearest cite only | `GET …/integration/asset-types` · `GET …/asset/road-assets` | evidence GAP · **không** Live bind |

> `sourceFormReady=no` · Live none P1 — user/SA xác nhận mã loại trước khi bind list (không tự approve Live).

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred note) · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-asset-other` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
PH-HUB/TWIN: TileGrid · tile other focus · assetOther + assetOtherSub + placeholder · data-placeholder=1 · tap no Nav
siblings: visible Out (dim) · cấm wire
PH-LIST: deferred banner · cấm fake list
PH-STD: alias note hub-focus stub
PH-AUTH: login next= note
PH-PUBLIC: keep /cuc + hotline
cấm: mock road-assets rows · gán mã loại · road-routes
```

## 6. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-ASSET-TYPE-CODE | **cấm** gán mã «Tài sản khác» · giữ placeholder đến khi SA/BE có mã khớp | SA/BE |
| GAP-PH-LIST-API | list `/khac` deferred · nearest `road-assets?type=` khi có mã · **cấm** invent controller · **cấm** mở list P1 | SA · Dev **không** Nav |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row khi Live sẵn · cite Asset+Integration · **cấm** invent PhAssetOther* | SA |
| GAP-PH-ROUTE-ALIAS | std `/web-rmms-ph-asset-other` = hub-focus review stub (P1) · **không** = list product | Dev mount stub OK |
| NOTE-≠-PH-NET | `road-routes` = ph-net only | CLOSED |
| NOTE-SIBLING | Out · **cấm** đụng placeholder khác | CLOSED |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |
| NOTE-META | Dev meta-only `zone`/`feature`/`focus` · **không** mở Nav | Dev |

## 7. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · real_view_parity v1 · **cấm** paste HTML · **cấm** Live list P1 |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T07:28:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=no`
