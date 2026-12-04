# SA — Solution — ban-do-tuan (mobile map · Bản đồ tuần)

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| title | [Mobile] Bản đồ tuần |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_2e36e29e`) |
| changeScope | `new_page` |
| packKind | **`map`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **map** push `#sc-ban-do-tuan` · **cấm** Kind A–G web / Grid / Report / hub AC |
| formPattern | N/A (Map full · FormMode none) |
| domain | **Patrol** sessions/check-ins/plan-points + **Gis** tiles/chainage · **cấm** invent `api/v1/ban-do-tuan` / `PatrolMapController` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-ban-do-tuan` · `handoff/design-compact.md` · `task_31acc4f2` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_c8c79eaa` |
| prior · data_analy | **confirmed** · `_data-analy/ban-do-tuan-*.md` · contentHash `sha256:ban-do-tuan-control-hint-20261118` · bffContentHash `sha256:ban-do-tuan-bff-20261118` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build ở SA |
| versionGate | `ok` |
| taskId | `task_2e36e29e` |
| confirmedBy | agent autoApprove · `task_2e36e29e` |
| updatedAt | `2026-11-19T02:50:00.000Z` |
| thisAction | **Bản đồ tuần** `#sc-ban-do-tuan` · live overlay sessions+check-ins+plan-points · clip MVT · basemap std/sat · locate · legend · next-card · Ghim GPS+opt chainage · dual chrome · **cấm** Fit / OSM.org / POST check-in on map |

**Cấm:** invent `GET ban-do-tuan` / `PatrolMapController` · clone sessions controller trên Mobile.Bff · app `:5101` trực tiếp · fork peer `patrol-map` DTO · drawings* / asset geojson P1 · Fit chip · OSM.org chip · WebView HTML · `LinmMap` kit · ERP.* · `mfeStdUrl` / `yarn start:std` · native alert · watermark Gói · device label · Step 4b / migration / e2e ở SA.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync (map = last overlay / empty · **cấm** full-screen block) · OMS map R1–R11.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol `PatrolSessionsController` + Gis tiles/chainage · **không** RMMS `ban-do-tuan` controller |
| API downstream | `GET api/v1/patrol/sessions` · `…/{id}/check-ins` · `…/{id}/plan-points` · `gis/tiles/{layer}/{z}/{x}/{y}.pbf` · opt `gis/chainage` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all + `GisTilesController` → `ApiBase` |
| App | iOS/Android Patrol repo reuse · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Active / next | Client filter «Đang tuần» · bind plan-points → next card · empty/fail → toast · map **vẫn mở** |
| Overlay geometry | **Live** check-ins + plan-points · peer shared_action reuse · **cấm** invent tracks API P1 |
| Map host | Dual **MapLibre** clip MVT · **cấm** WebView HTML demo · **cấm** OSM.org tile chip |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | POST check-in (sibling) · POST tracks · drawings* · asset geojson · Fit chip |

### Route decision

| | Choice |
|--|--------|
| Slug | `ban-do-tuan` **owns** `/ban-do-tuan` · map · 1 màn `#sc-ban-do-tuan` |
| Peer | `patrol-map` = **shared_action** reuse overlay APIs · **cấm** fork / re-enqueue peer |
| App prefix | `mobile-bff/api/v1` |
| App paths P1 | `GET patrol/sessions` · `GET …/{id}/check-ins` · `GET …/{id}/plan-points` · `GET gis/tiles/…` · opt `GET gis/chainage?lat&lng&route` |
| Step 4b | **N/A** — endpoints live · không BE align delta · **cấm** `/new-endpoint` |
| Rationale | Live Patrol+Gis đủ bind overlay + basemap + Ghim label · **cấm** invent map API |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` + `GisTilesController` | **cấm** `BanDoTuanController` local |
| BE HTTP | `PatrolSessionsController` · Gis map/tiles | live paths per bff table |
| Response DTO | `PatrolSessionDto` · `PatrolCheckInDto` · `PatrolPlanPointDto` · chainage km/label · MVT | reuse peer · **cấm** fork |
| HTTP app | reuse Patrol repository / use-cases | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Demo fallback | **không** re-scan demo · fail → toast · map mở · last overlay ok |
| Kit chrome | `LinmTopBar` · `LinmPrimaryButton` · `LinmChip` · `LinmToast` · map pin glyph | Design kit |
| Map composition | MapLibre feature host | **cấm** `LinmMap` kit · **cấm** WebView HTML |

---

## BFF / API contract (cite data_analy · hash skip)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| Active sessions | `GET patrol/sessions` | proxy | `PatrolSessionsController.GetList` | **PASS** |
| Check-in pins | `GET patrol/sessions/{id}/check-ins` | proxy | `GetCheckIns` | **PASS** |
| Plan / next | `GET patrol/sessions/{id}/plan-points` | proxy | `GetPlanPoints` | **PASS** |
| Clip tiles | `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` | `GisTilesController` | MapService | **PASS** · R2 |
| Chainage (opt) | `GET gis/chainage?lat&lng&route` | proxy | `GisMapController.GetChainage` | **PASS** · Ghim label |
| Nav / basemap / legend / locate | — | — | local | **không** API |
| POST check-in | `POST …/check-ins` | proxy | live | **sibling** · **không** gọi trên map |
| drawings* / asset geojson | — | — | — | **OUT** |

### Query params

| Path | Query |
|------|-------|
| `patrol/sessions` | `search` · `status` · `route` · `page` · `pageSize` |
| `gis/chainage` | `lat` · `lng` · `route` |

### DTO bind

| Wire | UI |
|------|-----|
| `PatrolSessionDto.Route` / `Code` / `Status` | header / next fallback |
| `PatrolCheckInDto` Lat/Lng · time | overlay Đã ghi |
| `PatrolPlanPointDto` label/km | next card · pin kế tiếp |
| Chainage km/label | Ghim opt label (POST = sibling) |
| MVT tiles | basemap Tiêu chuẩn · Vệ tinh |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| `patrol.sessions.read` | GET list / check-ins / plan-points | **reuse** |
| Gis tiles / chainage read | basemap · Ghim label | **reuse** |
| `patrol.sessions` write / check-in POST | sibling sheet | **không** gọi turn này |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **tz_na** | GET overlay — **không** form date | no date field on map |
| XCO | **xco_na** | list current-user / company filter BE | **cấm** client bypass |
| SHARE | **n/a** | **không** bảng RMMS mới | read + local chrome state |
| Offline | **map vẫn mở** | GET fail → toast · last overlay | **cấm** full-screen block · **cấm** native alert |
| GPS | **Live loc on Ghim + locate** | pinHere · locateMe | deny/timeout toast · **cấm** fake lat/lng |
| Camera | **n/a** | — | sibling |
| Push | **n/a** | — | — |
| Store | **n/a delta** | no new privacy claim | **cấm** localhost / LAN IP in solution |
| Step 4b | **N/A** | không endpoint mới | reuse Patrol+Gis live |
| Migration | **none** | — | **cấm** Schema_* |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T02:50:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** |
| Child tables this pack (BE) | **n/a** — read existing Patrol + Gis |
| Client store | basemap/legend isolate = local UI · **không** persist map state BE |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET patrol/sessions` (+ check-ins · plan-points) | BE + Mobile.Bff proxy | **Giữ** · bind overlay + next |
| `gis/tiles` · `gis/chainage` | live | **Giữ** · clip MVT · Ghim opt label |
| `api/v1/ban-do-tuan` / invent controller | **không** | **Cấm** tạo |
| drawings* / asset geojson / Fit / OSM.org | domain OUT / Design OUT | **Cấm** P1 |
| Native `#sc-ban-do-tuan` | Design dual prototype | **DELTA** MapLibre dual · zones BDT-00..11 |
| Peer `patrol-map` | shared_action APIs | **reuse** · **cấm** fork |
| POST check-in | sibling sheet | **không** gọi trên map · nav = sibling |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-ban-do-tuan` map | nav · map · next · Ghim · basemap · locate · legend | GET sessions* + tiles + opt chainage + local UI | **không** RMMS form entity |

### Field map (ui → dto → store)

| uiField | Zone | dtoField | Wire | Notes |
|---------|------|----------|------|-------|
| navBack | BDT-01 | — | local pop | iOS text · Android icon |
| title | BDT-02 | — | static / session | NavTitle |
| navCheckin | BDT-03 | — | sibling nav | **cấm** POST trên map |
| mapHost | BDT-04 | MVT + overlays | tiles + check-ins + plan-points | MapLibre clip |
| nextTitle | BDT-05 | plan-points / Route | GET | empty → toast · map mở |
| pinHere | BDT-06 | GPS + opt chainage | loc + `gis/chainage` | label only · POST sibling |
| baseStd/Sat | BDT-07 | — | local + tiles | **cấm** OSM.org |
| locateMe | BDT-08 | — | loc live | **cấm** Fit chip |
| lg* | BDT-09 | — | local isolate | filter client |
| mePopup | BDT-10 | — | local | MapPopup |
| toastErr | BDT-11 | — | toast | map **vẫn mở** |

**Cấm** invent DTO aggregate / ban-do-tuan path.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner |
|---------|-------------|--------|
| Entry `/ban-do-tuan` | push `#sc-ban-do-tuan` | owner slug |
| Back | pop | owner |
| Appear | GET sessions → check-ins + plan-points · tiles | owner |
| Ghi điểm tuần | nav sibling check-in sheet | **sibling** · **cấm** start/enqueue thêm |
| Ghim… | loc live + opt chainage label · toast deny | owner |
| Basemap chips | std / sat tile style | owner |
| Locate | me-dot + zoom | owner · **cấm** Fit |
| Legend | isolate overlay | owner |

**Cấm** Fit · OSM.org · invent tab · `UIAlert` / `AlertDialog` · WebView.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-F-BDT-01 | Overlay = **live** check-ins + plan-points · **cấm** invent tracks/drawings P1 |
| GAP-F-BDT-02 | Ghim = GPS + opt GET chainage **label** · POST/edit = sibling |
| GAP-F-BDT-03 | Basemap std/sat · **cấm** Fit · **cấm** OSM.org |
| GAP-F-BDT-04 | Fail GET → toast · map **vẫn mở** · **cấm** full-screen block |
| GAP-F-BDT-05 | Slug owns `/ban-do-tuan` · peer patrol-map **shared_action** · **cấm** fork |
| GAP-MOB-ACT-01/02 | Map-only · check-in sheet = sibling · **cấm** openSheet on map |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** zones BDT-00..11 |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| OMS R1–R11 | MapLibre clip live · Dev `/agent-dev-oms-map` |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/BanDoTuan/*` (or PatrolMap reuse alias) | `presentation/feature/bandotuan/*` |
| Use case | Fetch sessions / check-ins / plan-points · GetCurrentLocation · opt chainage | same |
| Repo | Patrol + Gis tiles via BFF | same |
| State | basemap · legend isolate · nextTitle · meDot · ghim label? | same |
| Map | MapLibre MVT clip + overlays | MapLibre same |
| Shell | AppRouter push `/ban-do-tuan` | nav host |
| DI | AppContainer | Hilt |

**Cấm** WebView HTML · invent map API · ERP.* · mfeStdUrl.

### Delta Dev (role sau — không implement turn SA)

1. Dual MapLibre `#sc-ban-do-tuan` zones BDT-00..11 · kit chrome.
2. Bind live sessions → check-ins / plan-points overlays + next card.
3. Basemap std/sat + locate + legend · **cấm** Fit / OSM.org.
4. Ghim: loc + opt chainage label · nav check-in = sibling only.
5. Verify (Dev): xcodegen + xcodebuild · `assembleDebug` · BFF `dotnet build` — **không** ở SA.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `ban-do-tuan` / **`map`** |
| solution_confirm | **approve** |
| BFF | sessions · check-ins · plan-points · gis/tiles · opt chainage · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-BAN-DO-TUAN` · `T-AND-BAN-DO-TUAN` · `T-BE-*` **n/a** |
| Kit | reuse chrome · MapLibre composition · dual Design |
| Delta Dev | live overlay bind · Ghim+chainage label · **cấm** Fit/OSM/POST-on-map |
| Verify (Dev) | iOS xcodegen/xcodebuild · Android assembleDebug · BFF dotnet build |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** mfeStdUrl |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T02:50:00.000Z` |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-control-hint-20261118 |
| bffContentHash | sha256:ban-do-tuan-bff-20261118 |
| realDataHash | sha256:ban-do-tuan-real-data-20261118 |
| taskId | `task_2e36e29e` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
