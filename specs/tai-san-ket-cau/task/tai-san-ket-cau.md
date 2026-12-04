# Team lead — Task — tai-san-ket-cau (mobile hub type-grid)

| Field | Value |
|-------|-------|
| feature | `tai-san-ket-cau` |
| title | [Mobile] [Tài sản] → Kết cấu hạ tầng (hub type-grid) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (hub type-grid Live · **cấm** typed CRUD · **cấm** Kind B FilterBar/export/FAB) |
| packKind | **`hub`** (PO + Design + SA confirm · search client fold · pageSize=200 · tile → list?type= · **cấm** invent `asset/kcht`) |
| stack | `native_dual` |
| Feature Kind | **hub** type-grid · `#sc-tai-san-ket-cau` `DES-MOB-TSKC` · zones AK-03…AK-06 · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — hub `tai-san` tileKcht → push `#sc-tai-san-ket-cau` · Back → hub · deep link `/tai-san/ket-cau` alias `/asset/kcht` · **cấm** invent tab / `mfeStdUrl` · **≠** `#sc-asset-kcht` hang-muc |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-ket-cau` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-ket-cau-control-hint.md` · `tai-san-ket-cau-bff-endpoints.md` · `tai-san-ket-cau-real-data.md` · `tai-san-ket-cau-action-tree.md` · handoff `data_analy-compact.md` · skillVersion `2026.11.18.1` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_1af5dc01` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `handoff/design-compact.md` · `task_48689364` · design_confirm=approve · hashSkip |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step 4b **N/A** · tz_na / xco_na · `task_60a525c4` |
| taskId | `task_8394e614` |
| contentHash | `sha256:tsk8394e614+assetTypes+ak03-06+hubTypeGrid+route_a` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T16:20:00.000Z` |
| thisAction | **Hub type-grid KCHT** `#sc-tai-san-ket-cau` only · GET `integration/asset-types` (?page=1&pageSize=200) · client search fold · HubTile+pict · empty/error/retry+toast · guest gate · tile → `tai-san-danh-sach?type=` · wire hub tileKcht · **cấm** overwrite `AssetKchtDashboard` hang-muc · **cấm** invent `asset/kcht` / hardcode 32/36 |

**Cấm:** invent path `asset/kcht` / CRUD asset-types / Kind B filter chips / export / FAB / ERP.* / WebView HTML / `mfeStdUrl` / `UIAlert` / `AlertDialog` / raw `NavigationBar` / M3 bar / `TabView` / watermark Gói / hardcode tiles khi GET OK / demoItems / fake 200 / enqueue sibling start (`GAP-MOB-ACT-06/07`) / `scaffold_new` / `/mobile-app-architecture` / Step 4b / migration / TL chạy e2e / `yarn build` / `yarn start:std` / implement native Write ở role TL / gộp `#sc-asset-kcht` hang-muc / overwrite hub `tai-san` body / init-data / alias-map / `{id}` trên hub.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **reuse** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `AssetTypesMobileController` (`IntegrationCatalogMobileController.cs`) |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Integration · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET integration/asset-types` Bearer · `page=1` · `pageSize=200` · bind `name`/`code`/`id` + pict · **cấm** invent path |
| kit | reuse map dual — `LinmTopBar` · `LinmSearchField` · HubTile+pict · `LinmEmptyChrome` · retry · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **N/A** |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse live GET + BFF · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — xem bảng dưới + `task/route_confirm.md` |
| `kit_skip` | yes · kit map dual · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — Integration GET **LIVE** · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — `AssetTypesMobileController` forward đủ |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: hub `#sc-tai-san` tile `tile-kcht` / LOOKUP kcht → **push** `#sc-tai-san-ket-cau` `DES-MOB-TSKC` (data-testid=`tai-san-ket-cau`). Deep link `/tai-san/ket-cau` · alias `/asset/kcht`. Back / leading → hub `tai-san` · **cấm** reimplement hub. Appear (auth): GET `integration/asset-types?page=1&pageSize=200` · bind HubTile name/code+pict · empty → EmptyChrome · network fail → error + retry + toast · **cấm** demoItems / fake 200 / hardcode 32/36. Search AK-03 **client fold** name/code · **không** API search. Tile AK-06 → `tai-san-danh-sach?type={code}` (sibling **done** · **cấm** reimplement list). Guest → Empty+CTA Login → trang-chu · no GET. Pack `tabs: none` · shell Tab 5 **giữ**. Hub tileKcht hiện toast → Dev **wire push** · **cấm** block hub ship. **≠** live `#sc-asset-kcht` `AssetKchtDashboard` hang-muc (keep separate · **cấm** overwrite). |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) → hub tai-san · tileKcht → #sc-tai-san-ket-cau · Back = hub · tile = list?type=`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar` / `LinmTopBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T16:20:00.000Z`.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-tai-san-ket-cau` | **GAP** — chưa có Feature hub type-grid pack · folder `AssetKcht/*` = `#sc-asset-kcht` hang-muc stats **≠** pack | **T-IOS-TAI-SAN-KET-CAU** — new/align `TaiSanKetCau` (hoặc feature riêng) · zones AK-03…AK-06 · **cấm** overwrite Dashboard |
| iOS hub `tai-san` tileKcht | **toast** sibling pending | **wire** push ket-cau · **cấm** reimplement hub |
| Android `#sc-tai-san-ket-cau` | **GAP** — `presentation/feature/assetkcht` = Dashboard hang-muc · `taisan` hub | **T-AND-TAI-SAN-KET-CAU** — dual parity · **cấm** gộp Dashboard |
| `GET integration/asset-types` | BE Integration + BFF `AssetTypesMobileController` **live** | **reuse** · pageSize=**200** · client search · **cấm** invent `asset/kcht` |
| `#sc-asset-kcht` hang-muc | live khác zone/copy | **cấm gộp** · keep separate |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit hub phone | dual map Design | Dev **cấm** raw NavBar · **cấm** `T-KIT-*` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-TAI-SAN-KET-CAU | kit | — | **n/a** | — | Kit hub **đã map dual** · Design `kit_missing_confirm` **N/A** — **không** giao Dev kit |
| **T-IOS-TAI-SAN-KET-CAU** | ios | SA · route_a · kit_skip | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship `Presentation/Features/TaiSanKetCau/*` (tên folder Dev chọn · **≠** AssetKchtDashboard) · `#sc-tai-san-ket-cau` · AK-03…AK-06 · TopBar LOOKUP · search client fold · LazyVGrid HubTile+pict · empty/error/retry+toast · guest gate · GET pageSize=200 · tile → list?type= · wire hub tileKcht → push · Back hub · offline error+retry · typography 13/≥16 · **cấm** hardcode / demoItems / gộp hang-muc · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-TAI-SAN-KET-CAU** | android | SA · route_a · kit_skip · T-IOS | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · Compose Grid HubTile · wire `taisan` tileKcht · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GET live · Step 4b **N/A** · **cấm** ERP.* |
| **T-BFF-*** | bff | — | **n/a** | — | `AssetTypesMobileController` đủ list GET |
| **T-QA-TAI-SAN-KET-CAU** | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | scenarios AC-01…09 · dual PNG · e2e-qa-mobile · **cấm** TL chạy |

### SA → TL id map

| SA id | TL id |
|-------|-------|
| T-TSKC-01…04 | gộp **T-IOS-TAI-SAN-KET-CAU** + **T-AND-TAI-SAN-KET-CAU** |
| T-TSKC-05 | **T-QA-TAI-SAN-KET-CAU** |

### Deps

```
T-BE-API (n/a) → T-IOS-TAI-SAN-KET-CAU → T-AND-TAI-SAN-KET-CAU → T-QA-TAI-SAN-KET-CAU
```

Serial Dev: iOS trước · Android sau (parity).

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết cấu hạ tầng | Text | LOOKUP |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AK-03 | Tìm loại… | SearchText | client fold name/code |
| grid AK-04 / tile AK-06 | loại KCHT | HubTile+pict | Live · list?type= |
| empty/error/retry | … | Empty+Button | toast **cấm** alert |
| loading | … | Spinner/skeleton | akLoading |

controlHint cite: `specs/_data-analy/tai-san-ket-cau-control-hint.md`

---

## Screens / zones

- `DES-MOB-TSKC` `#sc-tai-san-ket-cau` · AK-03…AK-06 · akGuestGate · akLoading · data-testid=`tai-san-ket-cau`
- tabs: none · Pattern=Hub type-grid · FormMode=none
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/ios/index.html#sc-tai-san-ket-cau`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/android/index.html#sc-tai-san-ket-cau`
- peerStdUrl: — (native)
- Grid/Report AC: **N/A** · Leave: **N/A** (hub RO)

---

## API

| FormMode | Endpoint | Notes |
|----------|----------|-------|
| Hub RO | `GET integration/asset-types` | `?page=1&pageSize=200` · Mobile.Bff |
| Search | — | client fold · **không** API search |
| CRUD / init-data / alias-map / `{id}` | — | **cấm** trên pack |
| Kind B / export / FAB | — | **cấm** trên pack |

---

## Siblings (reuse · cấm start/overwrite)

| slug | reason |
|------|--------|
| `tai-san` | hub entry · wire tileKcht only · **cấm** rewrite hub |
| `tai-san-danh-sach` | tile exit `?type=` · **done** · **cấm** reimplement list |
| `trang-chu` | guest CTA Login · reuse |
| `#sc-asset-kcht` / AssetKchtDashboard | hang-muc · **cấm gộp** · keep separate |
| web-rmms-asset-kcht / AssetKchtPage | cite peer · **cấm** overwrite web |

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-TAI-SAN-KET-CAU` |
| then | `T-AND-TAI-SAN-KET-CAU` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.18.1 | 1 |
