# Team lead — Task — ban-do (mobile map · Bản đồ · VN `/ban-do`)

| Field | Value |
|-------|-------|
| feature | `ban-do` |
| title | [Mobile] Bản đồ tài sản (`/ban-do`) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (specs slug · native = **reuse** peer `gis-map` · **cấm** fork engine) |
| packKind | **`map`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **map** · `#sc-ban-do` `DES-MOB-BD` · peer `#sc-gis-map` `DES-MOB-GIS` · OMS R1–R11 · **cấm** Kind A–G web / Grid / Report / invent tab |
| route_confirm | **route_a** (autoApprove=ON) — hub tile/row · detail Ghim · incident seg/CTA → push **cùng** map surface VN owner `/ban-do` `#sc-ban-do` (alias peer `#sc-gis-map`) · back pop `asset-hub` · dual chrome · Tab 5 giữ · **cấm** mfeStdUrl / Modal/Sheet |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **path** (repos đã có · **không** `scaffold_new`) |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **path** (repos đã có · **không** `scaffold_new`) |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/ban-do` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/ban-do-control-hint.md` · `ban-do-bff-endpoints.md` · `ban-do-real-data.md` · `ban-do-action-tree.md` · compact `handoff/data_analy-compact.md` · `task_b71109b8` |
| prior · po | **confirmed** · `po/requirement.md` · compact `handoff/po-compact.md` · `task_2bbead93` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-ban-do` · compact `handoff/design-compact.md` · `task_47b74d1d` · `kit_missing_confirm` **N/A** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · Step 4b **N/A** · compact `handoff/sa-compact.md` · `task_5ab44015` |
| taskId | `task_8c5b07aa` |
| updatedAt | `2026-11-18T16:42:00.000Z` |
| thisAction | **Bản đồ** VN `/ban-do` `#sc-ban-do` only · reuse Gis APIs + peer GisMap composition · dual chrome PO · focus GetById · **cấm** invent `api/v1/ban-do` · **cấm** gộp list/draw/heatmap/Twin/patrol-map |

**Cấm:** gộp list / draw / heatmap / Twin / camera ITS / patrol-map (`GAP-MOB-ACT-01/02`) · invent `api/v1/ban-do` / `BanDoController` · pin từ `incident/incidents` · WebView HTML Leaflet · `ERP.*` · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw `TabView` / M3 `NavigationBar` · ship hardcode pins khi BFF live (`GAP-MOB-REAL-02`) · enqueue basemap/legend/fit/search sibling packs (`GAP-MOB-ACT-07`) · start sibling hub/list/detail/incident (`GAP-MOB-ACT-06`) · `scaffold_new` / `/mobile-app-architecture` · `T-KIT-*` · e2e / `yarn start:std` ở role TL · Step 4b / migration · Write native code (trừ task MD) · fork second map feature folder.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · DOMAIN-MAP **Gis** · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth | Bearer + `X-Company-Id` + `X-Timezone` interceptor chung |
| kit | reuse chrome dual — `LinmTopBar` · `LinmChip` · `LinmToast` · `LinmTabBar` · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · **cấm** invent `LinmMap` kit · Design `kit_missing_confirm` **N/A** |
| map host | **reuse** iOS `Presentation/Features/GisMap/*` · Android `presentation/feature/gismap/*` · MapLibre/OSM clip BFF · **cấm** WebView HTML · **cấm** new `BanDo/` fork |
| peer | `gis-map` STATUS **done** · cùng overlay APIs · ban-do = **VN route owner** |
| scaffold | repos **đã có** · GisMap **shipped** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — Gis geojson/tiles + Asset GetById **live** · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Có phiên · tab **Trang Chủ** · stack dưới Home: `asset-hub` tile/row **Bản đồ** → **push** `#sc-ban-do` / `DES-MOB-BD` (cùng surface peer `#sc-gis-map`). `asset-detail` CTA **Ghim trên bản đồ** → push + nav args `assetId`. `incident-list` / `incident-detail` CTA **Bản đồ** → push **cùng** slug · **cấm** mở `patrol-map`. Back → **pop** `asset-hub`. Android trailing **Danh sách** → `go('asset-list')` reuse. iOS trailing **Lớp** → toast P1 «Lớp tài sản / sự cố · chú giải». Search / basemap / legend / fit / Hành lang = local cùng slug (dual PO). Tab 5 shell **giữ**. Deep link / shell route VN **`/ban-do`**. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab Bản đồ) |

IA lock:

```
(auth) Login → Tab 5
  Trang Chủ → asset-hub
    tile/row → push #sc-ban-do DES-MOB-BD   ← this pack (VN /ban-do)
    asset-detail Ghim → push + focus Id
    incident seg/CTA → push cùng surface (≠ patrol-map)
      ← back pop asset-hub
      → iOS Lớp+search+Hành lang · Android Danh sách (no search/corridor chip P1)
      → basemap Tiêu chuẩn·Vệ tinh·Fit · legend isolate
  Tab 5 shell giữ (home selected)
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm=path` · `android_repo_confirm=path` · `route_confirm=route_a` · `version_mismatch_action=recheck_new` · `2026-11-18T16:42:00.000Z`.

---

## Live gap (TL audit 2026-11-18)

| Surface | Live | TL task |
|---------|------|---------|
| iOS GisMap feature | **SHIPPED** `Presentation/Features/GisMap/*` · `#sc-gis-map` · search + corridor legend | **T-IOS-BAN-DO** = **DELTA** VN owner: a11y/`test` id **`sc-ban-do`** (keep peer id) · route `/ban-do` · dual chrome PO lock · **cấm** fork folder |
| Android GisMap feature | **SHIPPED** `presentation/feature/gismap/*` · `#sc-gis-map` · trailing Danh sách | **T-AND-BAN-DO** = **DELTA** same · `testTag("sc-ban-do")` · **cấm** search/corridor chip P1 |
| Hub / detail / incident entry | **WIRED** → GisMap (peer done) | **reuse** wire · verify push surface = ban-do owner · **cấm** reimplement hub (`GAP-MOB-ACT-06`) |
| `GET gis/geojson/{all\|incidents\|tuyen-duong}` · tiles · clusters | BFF + BE **live** · app **đã** gọi (peer) | **reuse** · **cấm** invent ban-do API |
| `GET asset/road-assets/{id}` | focus **live** (peer) | **reuse** GetById |
| Dual chrome PO | iOS search+corridor **present** · Android list **present** · verify vs Design BD-00..08 | **parity** zones · toast empty/fail · map **vẫn mở** |
| New BE / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit chrome | dual shipped | Dev **cấm** `T-KIT-*` |
| Sibling packs | gis-map done | **cấm** auto start siblings · chỉ align VN route |

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-BAN-DO | kit | — | **n/a** | — | Chrome kit **đã map dual** · map = feature composition · Design `kit_missing_confirm` **N/A** — **không** giao Dev kit |
| **T-IOS-BAN-DO** | ios | SA · route_a | pending | **`/agent-dev-ios`** · **`/agent-dev-oms-map`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` · OMS R1–R11 | Align VN `/ban-do` `#sc-ban-do` trên **reuse** `GisMap/*` · dual chrome iOS (Lớp+search+Hành lang) · GET geojson ×3 + tiles + focus · fail/empty → map trống + toast · map **vẫn mở** · **cấm** fork · **cấm** invent API · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-BAN-DO** | android | SA · route_a | pending | **`/agent-dev-android`** · **`/agent-dev-oms-map`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · OMS R1–R11 | Same field/API/DoD dual · reuse `gismap/*` · `#sc-ban-do` · Android Danh sách (**no** search/corridor chip P1) · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — Gis + Asset **live** · Step 4b **N/A** · SA FormMode↔API Map View only |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · TZ=`tz_na` · XCO=`xco_na` · SHARE=`share_tenant` |
| T-QA-BAN-DO | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` · T-QA-MAP-01 | AC slug `ban-do` · zones BD-00..08 · `yarn e2e-qa-mobile` · live sim 6.9" + emulator · store PNG `qa/store/ban-do` · R1–R11 smoke · **cấm** `yarn e2e-qa` web · **cấm** e2e ở TL |

**1 action = 1 feature `ban-do`.** **Cấm** gộp list / draw / heatmap / Twin / `patrol-map` in-scope. Entry wire = **shared_action reuse** peer gis-map — **cấm** start sibling packs (`GAP-MOB-ACT-06`).

---

## T-IOS-BAN-DO — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-BD` · `#sc-ban-do` · BD-00..08 · peer `DES-MOB-GIS` `#sc-gis-map` · `DES-MOB-TABBAR` |
| Pattern | Push map full · **không** Modal/Sheet |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-oms-map` (OMS R1–R11 · clip basemap · **cấm** OSM.org) |

### Scope

1. VN route owner `/ban-do` · screen id **`sc-ban-do`** (alias/keep peer `sc-gis-map` cho compat).
2. **Reuse** `GisMapView` / VM / UseCases — **cấm** copy folder `BanDo/`.
3. Dual chrome iOS: trailing **Lớp** toast P1 · **SearchField** local/`?search=` · legend **Hành lang** · basemap Tiêu chuẩn·Vệ tinh·Fit.
4. Overlays: TS = `gis/geojson/all` · SC = `gis/geojson/incidents` only · corridor = `tuyen-duong` · focus = `asset/road-assets/{id}`.
5. Empty/fail: map host **vẫn mở** + `LinmToast` · **cấm** hardcode pin ship.
6. DoD build: `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · `implement/ios.md`.

### OUT

draw CRUD · heatmap · invent ban-do API · WebView · `ERP.*` · `mfeStdUrl` · `UIAlert` · fork map engine.

---

## T-AND-BAN-DO — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | `DES-MOB-BD` · `#sc-ban-do` · BD-00..08 · peer `#sc-gis-map` |
| Pattern | Push map full · **không** Modal/Sheet |
| `devSlash` | `/agent-dev-android` + `/agent-dev-oms-map` |

### Scope

1. Same API/field parity iOS · reuse `gismap/*` · `testTag("sc-ban-do")`.
2. Dual chrome Android P1: trailing **Danh sách** → asset-list · **không** search chip · **không** corridor legend chip (corridor polyline vẫn load underlay nếu isolate All — theo peer; **cấm** chip Hành lang P1).
3. Basemap Tiêu chuẩn·Vệ tinh·Fit · clip BFF · **cấm** OSM.org/Esri/Google CDN.
4. DoD: `./gradlew :app:assembleDebug` PASS · `implement/android.md`.

### OUT

same as iOS + **cấm** AlertDialog.

---

## T-BE-* — n/a

| id | Why |
|----|-----|
| T-BE-API | SA: Map View → API-01..05 live · Create/Edit n/a · **cấm** invent ban-do |
| T-BE-MIG | entity/migration **none** · Step 4b **N/A** |

---

## Skills / DoD matrix (Dev)

| Task | Skills | Build gate |
|------|--------|------------|
| T-IOS-BAN-DO | `/agent-dev-ios` · `/agent-dev-oms-map` · `/dev-ios-swiftui` · R1–R11 | xcodebuild **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** |
| T-AND-BAN-DO | `/agent-dev-android` · `/agent-dev-oms-map` · `/dev-android-compose` · R1–R11 | `./gradlew :app:assembleDebug` |
| T-BE-* | — | **n/a** (no `dotnet build` gate) |
| T-QA-BAN-DO | `/agent-qa-mobile` | `yarn e2e-qa-mobile` only at QA role |

Field parity · offline N/A (GET-only map) · BFF prefix · kit map cite `ui/html-to-native-map.md` · **T-QA-TAB-01** Tab 5 shell giữ (home) — cite tab-index SSOT khi QA.

---

## Handoff next

| Next | Slash | Notes |
|------|-------|-------|
| Dev iOS | `/agent-dev-ios` (+ oms-map) | T-IOS-BAN-DO |
| Dev Android | `/agent-dev-android` (+ oms-map) | T-AND-BAN-DO |
| QA | `/agent-qa-mobile` | queued e2eQa · **cấm** TL chạy e2e |

compact: `specs/ban-do/handoff/team_lead-compact.md`  
STATUS: phase → `dev` sau PASS TL.
