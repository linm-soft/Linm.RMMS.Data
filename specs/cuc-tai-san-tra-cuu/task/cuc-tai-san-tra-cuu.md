# Team lead — Task — cuc-tai-san-tra-cuu (mobile list · Tra cứu tài sản)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu` |
| title | [Mobile] [Cục · Tài sản] → Tra cứu, thống kê tài sản |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design + SA confirm · phone search PH-02 · **cấm** Kind B / LinErpListFilterBar / export / FAB) |
| stack | `native_dual` |
| Feature Kind | **list RO** push `#sc-cuc-tai-san-tra-cuu` `DES-MOB-ASSET-SEARCH-LIST` · zones PH-01..05 · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — hub `cuc-tai-san` row `data-field=assetSearch` → push `#sc-cuc-tai-san-tra-cuu` · Back → hub · twin share page · **cấm** invent tab / deep-link web / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-tai-san-tra-cuu` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tai-san-tra-cuu-control-hint.md` · `cuc-tai-san-tra-cuu-bff-endpoints.md` · `cuc-tai-san-tra-cuu-real-data.md` · `cuc-tai-san-tra-cuu-action-tree.md` · handoff `data_analy-compact.md` · skillVersion `2026.11.18.1` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_73023e22` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `ui/review/demo-parity.md` · `handoff/design-compact.md` · `task_48f9f8f4` · design_confirm=approve |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step 4b **N/A** · `task_c21ab350` |
| taskId | `task_7f8e847f` |
| contentHash | `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T05:40:00.000Z` |
| thisAction | **List Tra cứu tài sản** `#sc-cuc-tai-san-tra-cuu` only · GET `asset/road-assets` (?search&page&pageSize=20) · cards · pager · empty/error/retry · row → sibling detail pending · **cấm** gộp hub / AssetList / detail / twin (`GAP-MOB-ACT-01/02`) |

**Cấm:** gộp `#sc-asset-list` / AssetAdjust / detail GET `{id}` / twin body (`GAP-MOB-ACT-01/02/06`) · invent path / Kind B `type` UI / export / FAB / summary-by-type UI · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw `NavigationBar` / M3 bar / `TabView` · watermark Gói · hardcode list khi GET OK · demoItems / fake 200 · enqueue sibling start (`GAP-MOB-ACT-06/07`) · `scaffold_new` / `/mobile-app-architecture` · Step 4b / migration · TL chạy e2e / `yarn build` / `yarn start:std` · implement native Write ở role TL.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **reuse** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController` + catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Asset · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | **chỉ** `GET asset/road-assets` Bearer · query `search` · `page` · `pageSize=20` · XCO get_only · **cấm** invent path · **cấm** Kind B `type` trên UI pack này |
| kit | reuse map dual — `LinmTopBar` · `LinmSearchField` · cards/chips · pager · `LinmEmptyChrome` · retry · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **N/A** |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse live GET · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — xem bảng dưới |
| `kit_skip` | yes · kit map dual · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — Asset GET **LIVE** · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — `RoadAssetsMobileController` + catch-all đủ `asset/*` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: hub `#sc-cuc-tai-san` (hoặc AssetHub) row `data-field=assetSearch` → **push** `#sc-cuc-tai-san-tra-cuu` `DES-MOB-ASSET-SEARCH-LIST` (data-testid=`cuc-tai-san-tra-cuu`). Back / leading → hub `cuc-tai-san` · **cấm** reimplement hub. Appear: GET `asset/road-assets` (?search&page&pageSize=20) · bind cards (code/name · assetTypeLabel chip · shownRouteName) · empty → EmptyChrome · network fail → error + retry · **cấm** demo SSOT / fake 200. Search PH-02 + Tìm → page=1. Pager Trang {page}/{total}. Row tap → sibling `cuc-tai-san-tra-cuu-detail` **pending_confirm** (toast nhãn / navigate stub OK · **cấm** ship detail body). Twin `/hoat-dong/tai-san/tra-cuu` = **share cùng page** · slug `hoat-dong-tai-san-tra-cuu` pending_confirm · **cấm** fork UI. Pack `tabs: none` · shell Tab 5 **giữ** · **cấm** invent tab (`GAP-TAB-01`). Hub chưa wire → Dev **register route** + accept push khi hub wires · **cấm** block list ship. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) → hub cuc-tai-san · assetSearch → #sc-cuc-tai-san-tra-cuu · Back = hub`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar` / `LinmTopBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T05:40:00.000Z`.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-tai-san-tra-cuu` | **MISSING** — không `Presentation/Features/CucTaiSanTraCuu/*` (hoặc AssetSearch*) | **T-IOS-ASSET-SEARCH-LIST** |
| Android `#sc-cuc-tai-san-tra-cuu` | **MISSING** — không `presentation/feature/cuctaisantracuu/*` | **T-AND-ASSET-SEARCH-LIST** |
| Hub `cuc-tai-san` assetSearch row | Hub/AssetHub có · entry wire có thể pending | **wire entry** trong T-IOS/AND · register AppRouter push · **cấm** reimplement hub |
| `GET asset/road-assets` | BE Asset + BFF `RoadAssetsMobileController` **live** · iOS `AssetRepositoryImpl.fetchList` · Android `AssetRepositoryImpl` / `ApiService.roadAssets` **live** | **reuse** repo · call với `search` + `page` + `pageSize=20` · **cấm** pass Kind B `type` từ UI pack này |
| `#sc-asset-list` AssetList | **live** khác zone / copy / type filter | **cấm gộp** · chỉ reuse Domain/Data · **cấm** ship AssetList chrome trên AssetSearch |
| Detail GET `{id}` / twin | siblings `pending_confirm` | **cấm** start (`GAP-MOB-ACT-06`) |
| summary-by-type / export / FAB | N/A trên list | **cấm** ship |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit list phone | dual map Design | Dev **cấm** raw NavBar · **cấm** `T-KIT-*` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-ASSET-SEARCH | kit | — | **n/a** | — | Kit list **đã map dual** · Design `kit_missing_confirm` **N/A** — **không** giao Dev kit |
| **T-IOS-ASSET-SEARCH-LIST** | ios | SA · route_a · kit_skip | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship `Presentation/Features/CucTaiSanTraCuu/*` (hoặc AssetSearch*) · `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · TopBar title LOOKUP assetSearch · search+Tìm · cards (code/name/type/route) · pager pageSize=20 · empty/error/retry · reuse `AssetRepository.fetchList(search:page:pageSize:)` **không** Kind B type · wire hub assetSearch → push · row → sibling stub · offline error+retry · auth gate · typography 13/≥16 · **cấm** gộp AssetList · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-ASSET-SEARCH-LIST** | android | SA · route_a · kit_skip | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · `presentation/feature/cuctaisantracuu/*` · Compose parity · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GET live · Step 4b **N/A** · **cấm** ERP.* |
| **T-BFF-*** | bff | — | **n/a** | — | `RoadAssetsMobileController` + catch-all đủ |
| **T-QA-ASSET-SEARCH-LIST** | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | scenarios list+search+pager+empty/error · dual PNG · e2e-qa-mobile · **cấm** TL chạy |

### Deps

```
T-BE-API (n/a) → T-IOS-ASSET-SEARCH-LIST → T-AND-ASSET-SEARCH-LIST → T-QA-ASSET-SEARCH-LIST
```

Serial Dev: iOS trước · Android sau (parity).

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | LOOKUP assetSearch.title ≥16 |
| search | Tìm mã / loại / tuyến | SearchText | GET search · **cấm** Kind B |
| searchBtn | Tìm | Button | submit page=1 |
| items[].code | Mã | Text | GET |
| items[].name | Tên | Text | GET |
| items[].type | Loại | Chip | assetTypeLabel |
| items[].route | Tuyến | Text | shownRouteName |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |
| navBack | Quay lại | BackButton | → cuc-tai-san |

---

## Screens / zones

- `DES-MOB-ASSET-SEARCH-LIST` `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · data-testid=`cuc-tai-san-tra-cuu`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu`
- peerStdUrl: — (native)
- Grid/Report AC: **N/A** · Leave: **N/A** (RO list)

---

## API

| FormMode | Endpoint | Notes |
|----------|----------|-------|
| List RO | API-01 `GET asset/road-assets` | `?search&page&pageSize=20` · Mobile.Bff |
| Detail | GET `{id}` | **OUT** — sibling `cuc-tai-san-tra-cuu-detail` |
| Kind B / export / summary | — | **cấm** trên list |

---

## Siblings (pending_confirm · cấm start)

| slug | reason |
|------|--------|
| `cuc-tai-san-tra-cuu-detail` | row → detail · GAP-MOB-ACT-06 |
| `hoat-dong-tai-san-tra-cuu` | twin share AssetSearchListPage |

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-ASSET-SEARCH-LIST` |
| then | `T-AND-ASSET-SEARCH-LIST` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.18.1 | 1 |
