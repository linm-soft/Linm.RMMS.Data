# Team lead — Task — tai-san-thu-thap (mobile sheet create · Pattern B)

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| title | [Mobile] [Tài sản] → Thêm tài sản thủ công (sheet create · Pattern B · POST Source=manual) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (align live AssetCollect → pack VN slug · sheet create Pattern B · POST Source=manual · photos local · **cấm** invent CollectController/Excel/media POST) |
| packKind | **`sheet`** (PO + Design + SA confirm · Pattern B · CTA luôn bật trừ saving · GPS deny on submit · Leave dirty · **cấm** Kind B / export / TabBar / map) |
| stack | `native_dual` |
| Feature Kind | **sheet create (Pattern B)** push `#sc-tai-san-thu-thap` `DES-MOB-ASSET-COLLECT` · zones AC-02…AC-10 · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — hub `tai-san` tileCollect → push `#sc-tai-san-thu-thap` · Back/success/cancel → hub · deep link `/tai-san/thu-thap` alias `/asset/collect` · **cấm** invent tab / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-thu-thap` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-thu-thap-control-hint.md` · `tai-san-thu-thap-bff-endpoints.md` · `tai-san-thu-thap-real-data.md` · `tai-san-thu-thap-action-tree.md` · handoff `data_analy-compact.md` · skillVersion `2026.11.18.1` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_b3f27fac` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `handoff/design-compact.md` · `task_25073dec` · design_confirm=approve · hashSkip · contentHash `sha256:tstt-ch-20261119a` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step 4b **N/A** · media GAP optional later · `task_62588555` · contentHash `sha256:tstt-sa-20261119a` |
| taskId | `task_1af6bced` |
| contentHash | `sha256:tstt-ch-20261119a` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T20:12:00.000Z` |
| thisAction | **Sheet create** `#sc-tai-san-thu-thap` only · GET init-data + asset-types + road-routes/search · opt patrol/sessions prefill · POST `asset/road-assets` Source=manual · GPS RO · photos local ≥1 UI · Pattern B errBanner · Leave dirty · guest gate · wire hub tileCollect · **cấm** gộp list/AI/adjust / invent media POST (`GAP-MOB-ASSET-COLLECT-MEDIA-01`) |

**Cấm:** invent CollectController / media POST / Excel / ERP.* / WebView HTML / `mfeStdUrl` / `UIAlert` / `AlertDialog` / raw `NavigationBar` / M3 bar / `TabView` / watermark Gói / hardcode catalog khi GET OK / demoItems / fake 200 / gõ tay GPS / invent outbox queue P1 / enqueue sibling start / `scaffold_new` / `/mobile-app-architecture` / Step 4b / migration / TL chạy e2e / `yarn build` / `yarn start:std` / implement native Write ở role TL / overwrite hub `tai-san` body / gộp `tai-san-dieu-chinh` / `asset-ai`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **reuse** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController` + Integration catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Asset · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET asset/road-assets/init-data` · `GET integration/asset-types` · `GET integration/road-routes/search` · `GET patrol/sessions` (opt) · `POST asset/road-assets` (Source=manual) · XCO create · **cấm** invent path |
| kit | reuse map dual — `LinmTopBar` · TextField · Select · SearchInput · PhotoRow · Banner · Primary/Secondary · LeaveConfirm · Toast · Empty guest · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **implement_kit** (reuse · **cấm** invent kit task) |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse live Signed create + catalogs · media GAP optional later · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — xem bảng dưới + `task/route_confirm.md` |
| `kit_skip` | yes · kit map dual · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — Asset create+init + Integration catalogs **LIVE** · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — `RoadAssetsMobileController` + Integration đủ |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: hub `#sc-tai-san` tile `tileCollect` / LOOKUP collect → **push** `#sc-tai-san-thu-thap` `DES-MOB-ASSET-COLLECT` (data-testid=`tai-san-thu-thap`; alias live `#sc-asset-collect` OK nếu dual-id). Deep link `/tai-san/thu-thap` · alias `/asset/collect`. Back / leading / Hủy / success → hub `tai-san` · Leave dirty confirm DES copy · **cấm** reimplement hub. Appear (auth): load catalogs (init-data · asset-types · road-routes/search · opt sessions) · GPS RO · **cấm** demoItems / fake 200. Submit AC-09: Pattern B validation → errBanner string[] · GPS deny on submit · POST Source=manual · toast Code · pop hub. Photos AC-08 local ≥1 UI · media POST GAP documented · **không** block create. Guest → Empty+CTA Login → trang-chu · no POST. Pack `tabs: none` · shell Tab 5 **giữ**. Hub `tai-san` tileCollect hiện toast → Dev **wire push** · AssetHub live push OK · **cấm** overwrite hub body. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) → hub tai-san · tileCollect → #sc-tai-san-thu-thap · Back/success/cancel = hub · Leave dirty`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar` / `LinmTopBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T20:12:00.000Z`.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-tai-san-thu-thap` | **PARTIAL** — `Presentation/Features/AssetCollect/*` = `#sc-asset-collect` · create+GPS+photos+leave **live** · catalogs/search **live** · **thiếu** dual-id pack · zone/testid AC-02…AC-10 · Pattern B errBanner (toast validation) · POST `source=manual` (body source nil) · guest gate trên sheet · title LOOKUP pack | **T-IOS-TAI-SAN-THU-THAP** — align AssetCollect tới AC-02…AC-10 |
| iOS hub `tai-san` tileCollect | **toast** `taiSan.toast.collect` | **wire** push collect · **cấm** reimplement hub |
| iOS AssetHub tileCollect | **wired** `onOpenCollect` → collect | cite · **cấm** overwrite |
| Android `#sc-tai-san-thu-thap` | **PARTIAL** — `presentation/feature/assetcollect` `#sc-asset-collect` · create dual · peer gaps dual | **T-AND-TAI-SAN-THU-THAP** — dual parity |
| Android hub `taisan` TileCollect | **toast** sibling | **wire** navigate · **cấm** rewrite hub |
| POST create + catalogs | BE Asset + BFF + Integration **live** · clients create **live** | **reuse** · set Source=manual · Pattern B banner · **cấm** invent path |
| Photos media POST | **GAP** local only | P1 local · **không** block · optional Step 4b later |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit sheet | dual map Design | Dev **cấm** raw NavBar · **cấm** `T-KIT-*` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-TAI-SAN-THU-THAP | kit | — | **n/a** | — | Kit sheet **đã map dual** · Design `kit_missing_confirm` implement_kit reuse — **không** giao Dev kit |
| **T-IOS-TAI-SAN-THU-THAP** | ios | SA · route_a · kit_skip | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Align/ship `Presentation/Features/AssetCollect/*` · `#sc-tai-san-thu-thap` (alias `#sc-asset-collect` OK) · AC-02…AC-10 · TopBar title LOOKUP · Pattern B errBanner · CTA luôn bật trừ saving · GPS RO deny on submit · photos local · Leave dirty DES · guest gate · POST Source=manual · wire hub `tai-san` tileCollect → push · Back/success → hub · offline toast fail · typography 13/≥16 · **cấm** invent media POST / demoItems / Excel · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-TAI-SAN-THU-THAP** | android | SA · route_a · kit_skip · T-IOS | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · `presentation/feature/assetcollect` · Compose parity · wire `taisan` TileCollect · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — create+catalogs live · Step 4b **N/A** · media GAP later · **cấm** ERP.* |
| **T-BFF-*** | bff | — | **n/a** | — | `RoadAssetsMobileController` + Integration đủ |
| **T-QA-TAI-SAN-THU-THAP** | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | scenarios create Pattern B + GPS deny + leave dirty + photos local + guest · dual PNG · e2e-qa-mobile · **cấm** TL chạy |

### Deps

```
T-BE-API (n/a) → T-IOS-TAI-SAN-THU-THAP → T-AND-TAI-SAN-THU-THAP → T-QA-TAI-SAN-THU-THAP
```

Serial Dev: iOS trước · Android sau (parity).

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | TopBar | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san · leave if dirty |
| name AC-02 | Tên tài sản | TextInput | POST Name |
| type AC-03 | Loại tài sản | Select | GET asset-types |
| route AC-04 | Tuyến đường | SearchInput | road-routes/search · no seed |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | KmTo optional |
| status AC-06 | Tình trạng | Select | init-data · default tot |
| gps AC-07 | Vị trí định vị | Text RO | Lat/Lng device · deny on submit |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | local · media GAP |
| btnSubmit AC-09 | Lưu | PrimaryButton | Pattern B · POST Source=manual |
| btnCancel AC-10 | Hủy | Secondary | leave dirty → hub |
| errBanner / leave / guest | … | Banner / Modal / Empty | Pattern B · DES |

controlHint cite: `specs/_data-analy/tai-san-thu-thap-control-hint.md`

---

## Screens / zones

- `DES-MOB-ASSET-COLLECT` `#sc-tai-san-thu-thap` · AC-02…AC-10 · errBanner · acGuestGate · leave-modal · data-testid=`tai-san-thu-thap` · alias live `#sc-asset-collect` OK
- tabs: none · Pattern=Sheet · FormMode=create (Pattern B) · Leave dirty
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap`
- peerStdUrl: — (native)
- Grid/Report AC: **N/A**

---

## API

| FormMode | Endpoint | Notes |
|----------|----------|-------|
| Catalogs | `GET asset/road-assets/init-data` · `GET integration/asset-types` · `GET integration/road-routes/search` | appear load · **cấm** seed fake |
| Prefill (opt) | `GET patrol/sessions` | optional · fail → toast · **không** block |
| Create | `POST asset/road-assets` | Source=manual · Name* Type* Route* KmFrom* KmTo? Status* Lat/Lng* |
| Media | — | GAP-MOB-ASSET-COLLECT-MEDIA-01 · local P1 · **cấm** invent POST |
| Excel / list GET on form | — | **cấm** trên pack |

---

## Siblings (reuse · cấm start/overwrite)

| slug | reason |
|------|--------|
| `tai-san` | hub entry · wire tileCollect only · **cấm** rewrite hub |
| `asset-collect` / AssetCollect | cite peer EN live folder · align zone pack · **cấm** invent second screen |
| web / AssetCollectPage | cite peer · **cấm** mfeStdUrl / overwrite |
| `tai-san-dieu-chinh` / `asset-ai` | sibling OUT · **cấm gộp** |

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-TAI-SAN-THU-THAP` |
| then | `T-AND-TAI-SAN-THU-THAP` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.18.1 | 1 |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 dorGate=PASS taskId=task_1af6bced -->
