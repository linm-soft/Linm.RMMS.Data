# Team lead — Task — tai-san-danh-sach (mobile list+detail RO)

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| title | [Mobile] [Tài sản] → Danh sách tài sản (list+detail RO same-slug) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (align live AssetList/AssetDetail → pack VN slug · **cấm** typed CRUD/PUT) |
| packKind | **`list`** (PO + Design + SA confirm · phone search AL-03 debounce 320ms · pageSize=50 · detail same-slug `?id=` · pin ban-do · **cấm** Kind B / export / FAB) |
| stack | `native_dual` |
| Feature Kind | **list+detail RO** push `#sc-tai-san-danh-sach` `DES-MOB-ASSET-LIST` · zones AL-03…AL-13 · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — hub `tai-san` tileList → push `#sc-tai-san-danh-sach` · Back → hub · deep link `/tai-san/danh-sach` alias `/asset/list` · **cấm** invent tab / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-danh-sach` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-danh-sach-control-hint.md` · `tai-san-danh-sach-bff-endpoints.md` · `tai-san-danh-sach-real-data.md` · `tai-san-danh-sach-action-tree.md` · handoff `data_analy-compact.md` · skillVersion `2026.11.18.1` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_e60266a9` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `handoff/design-compact.md` · `task_61479428` · design_confirm=approve · hashSkip |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step 4b **N/A** · tz_na / xco_get_only · `task_0cb3f222` |
| taskId | `task_ff37b6a8` |
| contentHash | `sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T14:10:00.000Z` |
| thisAction | **List+detail RO** `#sc-tai-san-danh-sach` only · GET `asset/road-assets` (?search&page&pageSize=50&type&zoneOrgCode) · GET `/{id}` same-slug · cards · pager · empty/error/retry · pin → `ban-do?focus=` · wire hub tileList · **cấm** gộp cuc-tai-san-tra-cuu / invent CRUD (`GAP-MOB-ACT-01/02`) |

**Cấm:** invent path / CRUD/PUT / Kind B filter chips / export / FAB / ERP.* / WebView HTML / `mfeStdUrl` / `UIAlert` / `AlertDialog` / raw `NavigationBar` / M3 bar / `TabView` / watermark Gói / hardcode list khi GET OK / demoItems / fake 200 / enqueue sibling start (`GAP-MOB-ACT-06/07`) / `scaffold_new` / `/mobile-app-architecture` / Step 4b / migration / TL chạy e2e / `yarn build` / `yarn start:std` / implement native Write ở role TL / gộp `#sc-cuc-tai-san-tra-cuu` chrome / overwrite hub `tai-san` body.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **reuse** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController` + catch-all |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Asset · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET asset/road-assets` Bearer · query `search` · `page` · `pageSize=50` · optional `type`/`zoneOrgCode` passthrough · `GET asset/road-assets/{id}` · XCO get_only · **cấm** invent path |
| kit | reuse map dual — `LinmTopBar` · `LinmSearchField` · cards/rows · pager · `LinmEmptyChrome` · retry · ReadonlyField · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **N/A** |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse live GET · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — xem bảng dưới + `task/route_confirm.md` |
| `kit_skip` | yes · kit map dual · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — Asset GET **LIVE** · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — `RoadAssetsMobileController` + catch-all đủ `asset/*` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: hub `#sc-tai-san` tile `tile-list` / LOOKUP list → **push** `#sc-tai-san-danh-sach` `DES-MOB-ASSET-LIST` (data-testid=`tai-san-danh-sach`; alias live `#sc-asset-list` OK nếu dual-id). Deep link `/tai-san/danh-sach` · alias `/asset/list`. Back / leading → hub `tai-san` · **cấm** reimplement hub. Appear (auth): GET `asset/road-assets` (?search&page&pageSize=50) · bind rows (name/type/code·route·km) · empty → EmptyChrome · network fail → error + retry · **cấm** demoItems / fake 200. Search AL-03 debounce 320ms → page=1. Pager Trước/Sau pageSize=50. Row tap → same-slug detail `?id=` (reuse AssetDetail logic in-slug · **cấm** fork CRUD). Detail GET `/{id}` RO · pin AL-12 → `ban-do?focus=` (disable !coords) · detail Back clear id. Guest → Empty+CTA Login → trang-chu · no GET. Pack `tabs: none` · shell Tab 5 **giữ**. Hub tileList hiện toast → Dev **wire push** · **cấm** block list ship. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) → hub tai-san · tileList → #sc-tai-san-danh-sach · Back = hub · ?id= detail same-slug · pin = ban-do`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar` / `LinmTopBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T14:10:00.000Z`.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-tai-san-danh-sach` | **PARTIAL** — `Presentation/Features/AssetList/*` = `#sc-asset-list` · thiếu pager pageSize=50 · error+retry chrome · guest gate · zone/testid pack · debounce ~350ms | **T-IOS-TAI-SAN-DANH-SACH** — align AssetList (+ in-slug detail) tới AL-03…AL-13 |
| iOS detail same-slug | **GAP** — `AssetDetail/*` push riêng · pinMap có · chưa `?id=` same-slug + ban-do focus wire chuẩn pack | gộp UX same-slug trong list feature · **reuse** Domain/Data `fetchById` · **cấm** overwrite unrelated Asset* |
| iOS hub `tai-san` tileList | **toast** sibling pending | **wire** push list · **cấm** reimplement hub |
| Android `#sc-tai-san-danh-sach` | **PARTIAL** — `presentation/feature/assetlist` `#sc-asset-list` · peer `assetdetail` · `taisan` hub | **T-AND-TAI-SAN-DANH-SACH** — dual parity |
| `GET asset/road-assets` + `/{id}` | BE Asset + BFF **live** · iOS/Android AssetRepository **live** | **reuse** · call pageSize=**50** + paged UI · optional type/zoneOrgCode passthrough **không** Kind B chips |
| `#sc-cuc-tai-san-tra-cuu` | live khác copy/pageSize=20 / zones | **cấm gộp** · chỉ reuse Domain/Data |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit list phone | dual map Design | Dev **cấm** raw NavBar · **cấm** `T-KIT-*` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-TAI-SAN-DANH-SACH | kit | — | **n/a** | — | Kit list **đã map dual** · Design `kit_missing_confirm` **N/A** — **không** giao Dev kit |
| **T-IOS-TAI-SAN-DANH-SACH** | ios | SA · route_a · kit_skip | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Align/ship `Presentation/Features/AssetList/*` (+ detail same-slug reuse AssetDetail logic) · `#sc-tai-san-danh-sach` (alias `#sc-asset-list` OK) · AL-03…AL-13 · TopBar title LOOKUP · search debounce 320ms · rows · pager pageSize=50 · empty/error/retry · guest gate · GET list + `/{id}` · pin → ban-do?focus= · wire hub tileList → push · Back hub · offline error+retry · typography 13/≥16 · **cấm** Kind B chips / demoItems / gộp CucTaiSanTraCuu · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-TAI-SAN-DANH-SACH** | android | SA · route_a · kit_skip · T-IOS | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · `presentation/feature/assetlist` (+ detail same-slug) · Compose parity · wire `taisan` tileList · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GET live · Step 4b **N/A** · **cấm** ERP.* |
| **T-BFF-*** | bff | — | **n/a** | — | `RoadAssetsMobileController` + catch-all đủ |
| **T-QA-TAI-SAN-DANH-SACH** | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | scenarios list+search+pager50+detail+pin+empty/error · dual PNG · e2e-qa-mobile · **cấm** TL chạy |

### Deps

```
T-BE-API (n/a) → T-IOS-TAI-SAN-DANH-SACH → T-AND-TAI-SAN-DANH-SACH → T-QA-TAI-SAN-DANH-SACH
```

Serial Dev: iOS trước · Android sau (parity).

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách tài sản | Text | LOOKUP · detail.title ≥16 |
| navBack | Quay lại | BackButton | list→tai-san · detail clear id |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| search AL-03 | Tìm mã / loại / tuyến… | SearchText | debounce 320ms → GET search |
| list/row AL-04/06 | name/type/code·route·km | List/ListRow | GET size 50 · tap ?id= |
| empty/error/retry AL-05 | … | Empty/Text/Button | **cấm** demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| detail.* AL-11 | Chi tiết RO | ReadonlyField | GET /{id} · cấm PUT |
| pinMap AL-12 | Xem trên bản đồ | Button | → ban-do?focus= · disable !coords |
| detail empty AL-13 | notFound/loadError | EmptyChrome | retry |

controlHint cite: `specs/_data-analy/tai-san-danh-sach-control-hint.md`

---

## Screens / zones

- `DES-MOB-ASSET-LIST` `#sc-tai-san-danh-sach` · AL-03…AL-13 · data-testid=`tai-san-danh-sach` · alias live `#sc-asset-list` OK
- tabs: none · Pattern=List(+detail same-slug) · FormMode=none
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach`
- peerStdUrl: — (native)
- Grid/Report AC: **N/A** · Leave: **N/A** (RO)

---

## API

| FormMode | Endpoint | Notes |
|----------|----------|-------|
| List RO | `GET asset/road-assets` | `?search&page&pageSize=50&type&zoneOrgCode` · Mobile.Bff |
| Detail RO | `GET asset/road-assets/{id}` | same-slug `?id=` · **cấm** PUT |
| Kind B / export / FAB | — | **cấm** trên pack |

---

## Siblings (reuse · cấm start/overwrite)

| slug | reason |
|------|--------|
| `tai-san` | hub entry · wire tileList only · **cấm** rewrite hub |
| `ban-do` | pin AL-12 → `?focus=` · reuse · **cấm** reimplement map |
| `cuc-tai-san-tra-cuu` | khác zone/pageSize · **cấm gộp** |
| web-rmms-asset-list / AssetList | cite peer · align live folder · **cấm** overwrite unrelated Asset* |

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-TAI-SAN-DANH-SACH` |
| then | `T-AND-TAI-SAN-DANH-SACH` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.18.1 | 1 |
