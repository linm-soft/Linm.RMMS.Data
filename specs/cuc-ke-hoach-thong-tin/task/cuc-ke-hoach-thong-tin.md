# Team lead — Task — cuc-ke-hoach-thong-tin (mobile list · Thông tin chung)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin` |
| title | [Mobile] [Cục · Kế hoạch] → Thông tin chung |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design + SA confirm · phone search PH-02 · **cấm** Kind B / LinErpListFilterBar / export / FAB) |
| stack | `native_dual` |
| Feature Kind | **list RO** push `#sc-cuc-ke-hoach-thong-tin` `DES-MOB-PLAN-INFO-LIST` · zones PH-01..05 · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — hub `cuc-ke-hoach` row `data-field=planInfo` → push `#sc-cuc-ke-hoach-thong-tin` · Back → hub · twin share page · **cấm** invent tab / deep-link web / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-ke-hoach-thong-tin` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/cuc-ke-hoach-thong-tin-control-hint.md` · `cuc-ke-hoach-thong-tin-bff-endpoints.md` · `cuc-ke-hoach-thong-tin-real-data.md` · `cuc-ke-hoach-thong-tin-action-tree.md` · handoff `data_analy-compact.md` · skillVersion `2026.11.15.2` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_7d6a50c4` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `ui/review/demo-parity.md` · `handoff/design-compact.md` · `task_60de8938` · design_confirm=approve |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step 4b **N/A** · `task_74761f97` |
| taskId | `task_be4c210d` |
| contentHash | `sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd` |
| skillVersion | `2026.11.15.2` |
| updatedAt | `2026-11-19T02:30:00.000Z` |
| thisAction | **List Thông tin chung** `#sc-cuc-ke-hoach-thong-tin` only · GET `maintenance/work-orders` (?search&page&pageSize=20) · cards · pager · empty/error/retry · row → sibling detail pending · **cấm** gộp hub / detail / twin / MntList (`GAP-MOB-ACT-01/02`) |

**Cấm:** gộp `#sc-mnt-list` / MntProgress / detail GET `{id}` / twin body (`GAP-MOB-ACT-01/02/06`) · invent `PlanInfoController` / `api/v1/plan-info` · `workType=` query · PATCH progress · Kind B filter / export / FAB · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw `NavigationBar` / M3 bar / `TabView` · watermark Gói · hardcode list khi GET OK · enqueue sibling start (`GAP-MOB-ACT-06/07`) · `scaffold_new` / `/mobile-app-architecture` · Step 4b / migration · TL chạy e2e / `yarn build` / `yarn start:std` · implement native Write ở role TL.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **reuse** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Maintenance · `WorkOrdersController` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | **chỉ** `GET maintenance/work-orders` Bearer · query `search` · `page` · `pageSize=20` · XCO get_only · TZ `dueAt` ICT · **cấm** invent path |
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
| `T-BE-*` | **n/a** — WorkOrders GET **LIVE** · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all đủ `maintenance/*` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: hub `#sc-cuc-ke-hoach` row `data-field=planInfo` → **push** `#sc-cuc-ke-hoach-thong-tin` `DES-MOB-PLAN-INFO-LIST` (data-testid=`cuc-ke-hoach-thong-tin`). Back / leading → hub `cuc-ke-hoach` · **cấm** reimplement hub. Appear: GET `maintenance/work-orders` (?search&page&pageSize=20) · bind cards (code/title/workType/status/routeName/dueAt/progressPercent display%) · empty → EmptyChrome · network fail → error + retry · **cấm** demo SSOT / fake 200. Search PH-02 + Tìm → page=1. Pager Trang {page}/{total}. Row tap → sibling `cuc-ke-hoach-thong-tin-detail` **pending_confirm** (toast nhãn / navigate stub OK · **cấm** ship detail body). Twin `/hoat-dong/ke-hoach/thong-tin` = **share cùng page** · slug `hoat-dong-ke-hoach-thong-tin` pending_confirm · **cấm** fork UI. Pack `tabs: none` · shell Tab 5 **giữ** · **cấm** invent tab (`GAP-TAB-01`). Hub `cuc-ke-hoach` chưa ship → Dev **register route** + accept push khi hub wires · **cấm** block list ship. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) → hub cuc-ke-hoach · planInfo → #sc-cuc-ke-hoach-thong-tin · Back = hub`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar` / `LinmTopBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T02:30:00.000Z`.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-ke-hoach-thong-tin` | **MISSING** — không `Presentation/Features/CucKeHoachThongTin/*` (hoặc PlanInfo*) | **T-IOS-PLAN-INFO-LIST** |
| Android `#sc-cuc-ke-hoach-thong-tin` | **MISSING** — không `presentation/feature/cuckehoachthongtin/*` | **T-AND-PLAN-INFO-LIST** |
| Hub `cuc-ke-hoach` planInfo row | Hub feature **draft/pending** · Cuc doors khác slug | **wire entry** trong T-IOS/AND khi hub có · register AppRouter push · **cấm** reimplement hub |
| `GET maintenance/work-orders` | BE `WorkOrdersController` + Mobile.Bff proxy **live** · iOS `MaintenanceRepositoryImpl.fetchWorkOrders` · Android MntList client **live** | **reuse** repo · **DELTA** thêm `search` query + `pageSize=20` cho pack này |
| `#sc-mnt-list` MntList | **live** khác zone / copy / filter trailing | **cấm gộp** · chỉ reuse Domain/Data layer · **cấm** ship mnt chrome trên PlanInfo |
| progressPercent | display % trên card · **no PATCH** | bind text · **cấm** gọi `/progress` |
| Detail GET `{id}` / twin | siblings `pending_confirm` | **cấm** start (`GAP-MOB-ACT-06`) |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit list phone | dual map Design | Dev **cấm** raw NavBar · **cấm** `T-KIT-*` |
| Kind B / export / FAB | N/A | **cấm** ship |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-PLAN-INFO | kit | — | **n/a** | — | Kit list **đã map dual** · Design `kit_missing_confirm` **N/A** — **không** giao Dev kit |
| **T-IOS-PLAN-INFO-LIST** | ios | SA · route_a · kit_skip | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship `Presentation/Features/CucKeHoachThongTin/*` (hoặc PlanInfo*) · `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · TopBar title LOOKUP · search+Tìm · cards · pager pageSize=20 · empty/error/retry · extend `fetchWorkOrders(search:page:pageSize:)` · wire hub planInfo → push · row → sibling stub · offline error+retry · auth gate · typography 13/≥16 · **cấm** workType= / Kind B / progress PATCH · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-PLAN-INFO-LIST** | android | SA · route_a · kit_skip | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · `presentation/feature/cuckehoachthongtin/*` · Compose parity · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GET live · Step 4b **N/A** · **cấm** ERP.* |
| **T-BFF-*** | bff | — | **n/a** | — | catch-all proxy đủ |
| **T-QA-PLAN-INFO-LIST** | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | scenarios list+search+pager+empty/error · dual PNG · e2e-qa-mobile · **cấm** TL chạy |

### Deps

```
T-BE-API (n/a) → T-IOS-PLAN-INFO-LIST → T-AND-PLAN-INFO-LIST → T-QA-PLAN-INFO-LIST
```

Serial Dev: iOS trước · Android sau (parity).

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin chung | Text | LOOKUP planInfo.title ≥16 |
| search | Tìm mã / tiêu đề / tuyến | SearchText | GET search · **cấm** workType= |
| searchBtn | Tìm | Button | submit page=1 |
| items[].code | Mã | Text | GET |
| items[].title | Tiêu đề | Text | title \|\| code |
| items[].workType | Loại việc | Chip | LOOKUP |
| items[].status | Trạng thái | Chip | LOOKUP |
| items[].routeName | Tuyến | Text | GET |
| items[].dueAt | Hạn | DateText | ICT |
| items[].progressPercent | Tiến độ | Text | display % · no PATCH |
| pager | Trang {page}/{total} | Pagination | pageSize=20 |
| empty/error/retry | … | EmptyChrome/Text/Button | LOOKUP |
| navBack | Quay lại | BackButton | → cuc-ke-hoach |

---

## Screens / zones

- `DES-MOB-PLAN-INFO-LIST` `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=`cuc-ke-hoach-thong-tin`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin`
- peerStdUrl: — (native)
- Grid/Report AC: **N/A** · Leave: **N/A** (RO list)

---

## API

| FormMode | Endpoint | Notes |
|----------|----------|-------|
| List RO | API-01 `GET maintenance/work-orders` | `?search&page&pageSize=20` · Mobile.Bff |
| Detail | GET `{id}` | **OUT** — sibling `cuc-ke-hoach-thong-tin-detail` |
| progress / CRUD | — | **cấm** trên list |

---

## Siblings (pending_confirm · cấm start)

| slug | reason |
|------|--------|
| `cuc-ke-hoach-thong-tin-detail` | row → detail · GAP-MOB-ACT-06 |
| `hoat-dong-ke-hoach-thong-tin` | twin share PlanInfoListPage |

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-PLAN-INFO-LIST` |
| then | `T-AND-PLAN-INFO-LIST` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.15.2 | 1 |
