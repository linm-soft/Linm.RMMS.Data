# Team lead — Task — tai-san-dieu-chinh (mobile list + soft DELETE)

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| title | [Mobile] [Tài sản] → Bớt hoặc sửa tài sản (list + soft DELETE · Sửa→peer) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (align live AssetAdjust → pack VN slug · list + soft DELETE modal · Sửa→`tai-san-danh-sach?id=` · **cấm** typed CRUD/PUT) |
| packKind | **`list`** (PO + Design + SA confirm · phone search AA-03 debounce 320ms · pageSize=50 · AA-08 soft DELETE · **cấm** Kind B / export / FAB) |
| stack | `native_dual` |
| Feature Kind | **list(+soft-delete modal)** push `#sc-tai-san-dieu-chinh` `DES-MOB-ASSET-ADJUST` · zones AA-03…AA-08 · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — hub `tai-san` tileAdjust → push `#sc-tai-san-dieu-chinh` · Back → hub · deep link `/tai-san/dieu-chinh` alias `/asset/adjust` · **cấm** invent tab / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-dieu-chinh` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-dieu-chinh-control-hint.md` · `tai-san-dieu-chinh-bff-endpoints.md` · `tai-san-dieu-chinh-real-data.md` · `tai-san-dieu-chinh-action-tree.md` · handoff `data_analy-compact.md` · skillVersion `2026.11.18.1` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_78408d6a` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `handoff/design-compact.md` · `task_dfe05c96` · design_confirm=approve · hashSkip · contentHash `sha256:tsdc-ch-20261119a` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step 4b **N/A** · tz_na / xco_get_delete · `task_5aee7129` · contentHash `sha256:tsdc-ch-20261119a` |
| taskId | `task_3d3c6759` |
| contentHash | `sha256:tsdc-ch-20261119a` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T16:00:00.000Z` |
| thisAction | **List + soft DELETE** `#sc-tai-san-dieu-chinh` only · GET `asset/road-assets` (?search&page&pageSize=50) · DELETE `/{id}` soft AA-08 · Sửa → peer `tai-san-danh-sach?id=` · cards · pager · empty/error/retry · guest gate · wire hub tileAdjust · **cấm** gộp collect/AI/list form / invent PUT (`GAP-MOB-ACT-01/02`) |

**Cấm:** invent path / PUT typed CRUD / Kind B filter chips / export / FAB / ERP.* / WebView HTML / `mfeStdUrl` / `UIAlert` / `AlertDialog` / raw `NavigationBar` / M3 bar / `TabView` / watermark Gói / hardcode list khi GET OK / demoItems / fake 200 / hard delete / enqueue sibling start (`GAP-MOB-ACT-06/07`) / `scaffold_new` / `/mobile-app-architecture` / Step 4b / migration / TL chạy e2e / `yarn build` / `yarn start:std` / implement native Write ở role TL / overwrite hub `tai-san` body / gộp `asset-collect` / `asset-ai`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **reuse** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController` + catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Asset · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET asset/road-assets` Bearer · query `search` · `page` · `pageSize=50` · `DELETE asset/road-assets/{id}` soft · XCO get_delete · **cấm** invent path |
| kit | reuse map dual — `LinmTopBar` · `LinmSearchField` · cards/rows · pager · Secondary/Danger · Modal · `LinmToast` · Empty/error/retry · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **N/A** |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse live GET+DELETE soft · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — xem bảng dưới + `task/route_confirm.md` |
| `kit_skip` | yes · kit map dual · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — Asset GET+DELETE soft **LIVE** · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — `RoadAssetsMobileController` + catch-all đủ `asset/*` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: hub `#sc-tai-san` tile `tileAdjust` / LOOKUP adjust → **push** `#sc-tai-san-dieu-chinh` `DES-MOB-ASSET-ADJUST` (data-testid=`tai-san-dieu-chinh`; alias live `#sc-asset-adjust` OK nếu dual-id). Deep link `/tai-san/dieu-chinh` · alias `/asset/adjust`. Back / leading → hub `tai-san` · **cấm** reimplement hub. Appear (auth): GET `asset/road-assets` (?search&page&pageSize=50) · bind rows (code/type/route) · empty → EmptyChrome · network fail → error + retry · **cấm** demoItems / fake 200. Search AA-03 debounce **320ms** → page=1. Pager Trước/Sau pageSize=50. **Sửa** AA-07 → peer `tai-san-danh-sach?id=` (reuse · **cấm** PUT / invent detail form). **Bớt** AA-06 → modal AA-08 `#md-asset-remove` (alias OK) · confirm → DELETE soft · toast Code · fail giữ row. Guest → Empty+CTA Login → trang-chu · no GET. Pack `tabs: none` · shell Tab 5 **giữ**. Hub `tai-san` tileAdjust hiện toast → Dev **wire push** · AssetHub live push OK · **cấm** overwrite hub body. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) → hub tai-san · tileAdjust → #sc-tai-san-dieu-chinh · Back = hub · Sửa = tai-san-danh-sach?id= · Bớt = soft DELETE`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar` / `LinmTopBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T16:00:00.000Z`.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-tai-san-dieu-chinh` | **PARTIAL** — `Presentation/Features/AssetAdjust/*` = `#sc-asset-adjust` · GET pageSize=50 · softDelete live · modal `#md-asset-remove` · debounce **350ms** · **thiếu** pager UI · zone/testid pack · guest gate · error+retry chrome · Sửa → `onOpenDetail` (asset-detail) **≠** peer `tai-san-danh-sach?id=` | **T-IOS-TAI-SAN-DIEU-CHINH** — align AssetAdjust tới AA-03…AA-08 |
| iOS hub `tai-san` tileAdjust | **toast** `taiSan.toast.adjust` | **wire** push adjust · **cấm** reimplement hub |
| iOS AssetHub tileAdjust | **wired** `onOpenAdjust` → `showAssetAdjust` | cite · **cấm** overwrite |
| Android `#sc-tai-san-dieu-chinh` | **PARTIAL** — `presentation/feature/assetadjust` `#sc-asset-adjust` · softDelete · peer gaps dual | **T-AND-TAI-SAN-DIEU-CHINH** — dual parity |
| Android hub `taisan` TileAdjust | **toast** sibling | **wire** navigate · **cấm** rewrite hub |
| `GET` + `DELETE` soft | BE Asset + BFF **live** · iOS/Android SoftDelete + fetchList **live** | **reuse** · bind page+pager UI · **cấm** invent path |
| Sửa peer | live → asset-detail | **retarget** `tai-san-danh-sach?id=` · **cấm** start/overwrite peer |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit list phone | dual map Design | Dev **cấm** raw NavBar · **cấm** `T-KIT-*` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-TAI-SAN-DIEU-CHINH | kit | — | **n/a** | — | Kit list **đã map dual** · Design `kit_missing_confirm` **N/A** — **không** giao Dev kit |
| **T-IOS-TAI-SAN-DIEU-CHINH** | ios | SA · route_a · kit_skip | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Align/ship `Presentation/Features/AssetAdjust/*` · `#sc-tai-san-dieu-chinh` (alias `#sc-asset-adjust` OK) · AA-03…AA-08 · TopBar title LOOKUP · search debounce **320ms** · rows code/type/route · pager pageSize=50 · empty/error/retry · guest gate · GET list · DELETE soft + modal · toast Code · Sửa → `tai-san-danh-sach?id=` · wire hub `tai-san` tileAdjust → push · Back hub · offline error+retry · typography 13/≥16 · **cấm** Kind B / demoItems / PUT / hard delete · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-TAI-SAN-DIEU-CHINH** | android | SA · route_a · kit_skip · T-IOS | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · `presentation/feature/assetadjust` · Compose parity · wire `taisan` TileAdjust · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GET+DELETE soft live · Step 4b **N/A** · **cấm** ERP.* |
| **T-BFF-*** | bff | — | **n/a** | — | `RoadAssetsMobileController` + catch-all đủ |
| **T-QA-TAI-SAN-DIEU-CHINH** | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | scenarios list+search+pager50+Sửa peer+soft DELETE+empty/error · dual PNG · e2e-qa-mobile · **cấm** TL chạy |

### Deps

```
T-BE-API (n/a) → T-IOS-TAI-SAN-DIEU-CHINH → T-AND-TAI-SAN-DIEU-CHINH → T-QA-TAI-SAN-DIEU-CHINH
```

Serial Dev: iOS trước · Android sau (parity).

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | debounce 320ms → GET search |
| list/row AA-04 | code/type/route | List/ListRow | GET size 50 |
| btnEdit AA-07 | Sửa | Button | → tai-san-danh-sach?id= |
| btnRemove AA-06 | Bớt | Button | open AA-08 |
| empty/error/retry AA-05 | … | Empty/Text/Button | **cấm** demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| mdConfirm AA-08 | Bớt | Modal+Button | DELETE soft · toast |

controlHint cite: `specs/_data-analy/tai-san-dieu-chinh-control-hint.md`

---

## Screens / zones

- `DES-MOB-ASSET-ADJUST` `#sc-tai-san-dieu-chinh` · AA-03…AA-08 · data-testid=`tai-san-dieu-chinh` · alias live `#sc-asset-adjust` OK · modal `#md-asset-remove` OK
- tabs: none · Pattern=List(+soft-delete modal) · FormMode=none
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh`
- peerStdUrl: — (native)
- Grid/Report AC: **N/A** · Leave: **N/A**

---

## API

| FormMode | Endpoint | Notes |
|----------|----------|-------|
| List RO | `GET asset/road-assets` | `?search&page&pageSize=50` · Mobile.Bff |
| SoftDel AA-08 | `DELETE asset/road-assets/{id}` | soft IsActive=false · toast Code · fail giữ row |
| Sửa (nav) | — | local · `tai-san-danh-sach?id=` · **cấm** PUT |
| Kind B / export / FAB | — | **cấm** trên pack |

---

## Siblings (reuse · cấm start/overwrite)

| slug | reason |
|------|--------|
| `tai-san` | hub entry · wire tileAdjust only · **cấm** rewrite hub |
| `tai-san-danh-sach` | Sửa AA-07 → `?id=` · reuse · **cấm** start/overwrite |
| `asset-adjust` / AssetAdjust | cite peer EN live folder · align zone pack · **cấm** invent second screen |
| web-rmms-asset-adjust | cite peer · **cấm** mfeStdUrl |
| `asset-collect` / `asset-ai` | sibling OUT · **cấm gộp** |

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-TAI-SAN-DIEU-CHINH` |
| then | `T-AND-TAI-SAN-DIEU-CHINH` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.18.1 | 1 |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 dorGate=PASS taskId=task_3d3c6759 -->
