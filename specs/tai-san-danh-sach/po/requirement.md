# PO — Requirement — tai-san-danh-sach (mobile list · Danh sách tài sản)

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| title | [Mobile] Danh sách tài sản |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`list`** (PO confirm · data-analy đề xuất) |
| formPattern | **N/A** (list + detail RO same-slug · **không** submit) |
| stack | `native_dual` |
| thisAction | **List + detail RO** `#sc-tai-san-danh-sach` · zones `AL-03`…`AL-13` · search debounce · pager **50** · pin → `ban-do` · **cấm** typed CRUD / Kind B FilterBar / export / PUT |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_e60266a9` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-danh-sach` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / test thủ công thay runtime |
| prior | data-analy **confirmed** · `specs/_data-analy/tai-san-danh-sach-control-hint.md` · `tai-san-danh-sach-bff-endpoints.md` · `tai-san-danh-sach-action-tree.md` · `tai-san-danh-sach-real-data.md` · handoff `data_analy-compact.md` · contentHash `sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44` · **hash skip** — **cấm** re-scan demo HTML / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) · cluster `specs/tai-san-danh-sach/specs/_data-analy/` **không** — SSOT = `_data-analy/tai-san-danh-sach-*` |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T13:50:00.000Z` |
| taskId | `task_e60266a9` |

**Cấm:** invent API ngoài `GET asset/road-assets` (+ `/{id}`) · ERP.* · `mfeStdUrl` · ship list từ `demoItems` · watermark · typed CRUD new_page · PUT detail · invent Kind B FilterBar / type·zone chips UI / export · enqueue detail sheet riêng · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · overwrite peer `web-rmms-asset-list` / desktop `asset` · `UIAlert` / `AlertDialog` / `window.alert`.

## 1. Goal

Màn **Danh sách tài sản** native dual (iOS SwiftUI + Android Compose): list RO từ BFF · search debounce server · pager `pageSize=50` · row → detail same-slug `?id=` RO · pin map → `/ban-do?focus=` reuse. Persona: hiện trường · tuần đường · quản lý tài sản đường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent controller · WebView HTML · `mfeStdUrl`.

**1 action = 1 feature.** Slug `tai-san-danh-sach` = `#sc-tai-san-danh-sach` (list + detail RO same-slug). Detail **không** enqueue feature riêng (`GAP-MOB-ACT-07`). Search / pager / empty / retry / auth gate = **cùng slug**. Pin map = **reuse** `ban-do` (done) — **không** start.

Entry: hub `tai-san` tile **Danh sách** → push `#sc-tai-san-danh-sach` (`reuse` hub · **cấm** reimplement `#sc-tai-san`). Optional deep-link query `?type=` / `?zone=` passthrough GET — **cấm** invent chip UI P1.

## 2. changeScope `new_page`

Pack **list mới** theo data-analy (`changeScope=new_page` · BY-URL `/tai-san/danh-sach` · web `AssetListPage`). Native chưa ship production list tài sản khớp SSOT. Demo HTML pack = **N/A** (STATUS) — Design tạo dual prototype từ zones `AL-*` + LOOKUP web SSOT · **không** re-scan demo crawl (`GAP-PO-DEMO-RESCAN-01`).

**OUT scope CRUD:** **cấm** typed create/edit/delete trên slug · **cấm** PUT detail.

## 3. DoD (đo được)

1. Dual native push `#sc-tai-san-danh-sach`: TopBar title **Danh sách tài sản** · back → hub `tai-san` · SearchText `AL-03` · List `AL-04` cards `AL-06` · empty/error/retry `AL-05` · pager prev/next · pageSize **50**. Frame proto iOS 390×844 · Android 412×915.
2. Guest: EmptyChrome + CTA **Đăng nhập** → `/trang-chu` · **không** GET.
3. Appear signed-in: GET `asset/road-assets` page=1 `pageSize=50` · optional passthrough `type`/`zoneOrgCode` từ URL · bind §6 · **cấm** `demoItems` fallback.
4. Search debounce **320ms**: trim · reset page=1 · GET `search` · emptyFilter khi 0.
5. Row tap `AL-06` → same-slug `?id=` · GET `asset/road-assets/{id}` · detail RO fields `AL-11` · empty/error `AL-13`.
6. Detail back: clear `id` · về list (giữ search/page nếu có).
7. Pin map `AL-12` **Xem trên bản đồ**: nav `/ban-do?focus={id}` · **disable** khi thiếu lat/lng · **cấm** map engine trên slug.
8. Error / 4xx / offline: LOOKUP error + **Thử lại** · **cấm** fake 200 / hardcode list.
9. Pager: prev/next · re-GET · pageSize cố định **50**.
10. Kit reuse: `LinmTopBar` · `LinmSearchField` · `LinmList` / Lazy list · list row/card · `LinmEmptyChrome` · pagination · `LinmButton` · `LinmToast` · ReadonlyField detail. **Cấm** raw alert · **cấm** invent FilterBar Kind B (`GAP-MOB-ACT-05`).
11. Typography: label/meta **13** · title/field/row ≥**16** (`GAP-TYP-01`) · dual copy parity LOOKUP.
12. App chỉ `{BffPrefix}` · Bearer Keychain / Encrypted · **cấm** biết RMMS `:5101`.
13. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
14. QA (role sau): Maestro slug only · login → hub Tài sản → tile Danh sách → list → row detail → pin ban-do (nếu coords) · store PNG `qa/store/tai-san-danh-sach` · **cấm** `yarn e2e-qa` web.
15. BE align: **không** endpoint mới — reuse `GET asset/road-assets` (+ `/{id}`) qua `RoadAssetsMobileController`. Step 4b **N/A**.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/tai-san-danh-sach.md` | list · peer cite `web-rmms-asset-list` (**không** overwrite) |
| CTX-02 | `docs/context/features/tai-san.md` | parent hub entry tileList |
| DEM | **N/A** (STATUS) · web zones `AL-03`…`AL-13` SSOT `AssetListPage.tsx` | Design tạo dual pack proto |
| DEM-pack | `specs/tai-san-danh-sach/ui/prototype/{ios,android}/index.html` | Design next · `#sc-tai-san-danh-sach` |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/tai-san-danh-sach-control-hint.md` | controlHint · **hash skip read** |
| DA-02 | `specs/_data-analy/tai-san-danh-sach-bff-endpoints.md` | BFF GET road-assets |
| DA-03 | `specs/_data-analy/tai-san-danh-sach-action-tree.md` | 1 list + detail same-slug · pin reuse |
| DA-04 | `specs/_data-analy/tai-san-danh-sach-real-data.md` | §A+§B bind · map none · progress refresh |
| HC-01 | `specs/tai-san-danh-sach/handoff/data_analy-compact.md` | prior compact |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `RoadAssetsMobileController` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP Asset · `RoadAssetsController` · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | TopBar / Search / List / Empty / Button / Toast |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + compact (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §A+§B (**cấm** re-scan HTML). UNCLEAR = **none**.

| Field / zone | VN | controlHint | Required | Kit | Notes |
|--------------|----|-------------|----------|-----|-------|
| pageTitle | Danh sách tài sản | Text | * | `LinmTopBar` | LOOKUP `title` · detail → `detail.title` |
| navBack | Quay lại | BackButton | * | `LinmTopBar` | list → `tai-san` · detail → clear `?id=` |
| guestGate | Đăng nhập để xem danh sách tài sản. | EmptyChrome | * | empty | guest · no GET |
| guestLogin | Đăng nhập | PrimaryButton | * | CTA | → `/trang-chu` |
| search `AL-03` | Tìm mã / loại / tuyến… | **SearchText** debounce 320ms | | `LinmSearchField` | LOOKUP `search` · **không** FilterBar |
| list `AL-04` | danh sách tài sản | List | * | `LinmList` / LazyColumn | GET · PAGE_SIZE **50** |
| row `AL-06` | name / type / code·route·km | ListRow | * | card | tap → `?id=` |
| row.name | Tên (fallback mã) | Text | * | primary | `name` \|\| `code` |
| row.type | Loại | Text / Chip | | meta 13 | `assetTypeLabel(type)` |
| row.meta | Mã · Tuyến · KM | Text | | meta 13 | route + chainage |
| empty `AL-05` | Không có tài sản / Không tìm thấy… | EmptyChrome | | empty | `empty` / `emptyFilter` |
| error `AL-05` | Không tải được danh sách | Text + retry | | error | `error` / `loadError` |
| btnRetry | Thử lại | Button | | secondary | re-GET |
| loading | Đang tải… | Progress | | chrome | LOOKUP `loading` |
| pager | Trước / Sau | Pagination | * | prev/next | pageSize **50** |
| detail.* `AL-11` | name/type/code/status/updated/km/gps/route | ReadonlyField | * | form RO | GET `/{id}` · **cấm** PUT |
| pinMap `AL-12` | Xem trên bản đồ | PrimaryButton | | CTA | → `/ban-do?focus=` · disable !coords |
| detail empty `AL-13` | Không tìm thấy / load error | EmptyChrome | | empty | `detail.notFound` / `detail.loadError` |

**tabs:** none (`GAP-TAB-01`) — 1 surface list(+detail same-slug).

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| List | GET | `asset/road-assets` | **yes** — `search` · `page` · `pageSize=50` · optional `type` · `zoneOrgCode` |
| Detail | GET | `asset/road-assets/{id}` | **yes** — same-slug `?id=` |
| Pin map | — | — | **local** · `ban-do?focus=` reuse |
| Back hub | — | — | **local** · `tai-san` reuse |
| Auth guest | — | — | **local** · home |

### Bind (real-data §B)

| UI | DTO |
|----|-----|
| row.name | `name` \|\| `code` |
| row.type | `type` → `assetTypeLabel` |
| row.code / route / km | `code` · `routeName`/`route` · `kmFrom`/`kmTo` |
| detail.name…route | GET `/{id}` fields §B · status VN LOOKUP · updatedAt ICT · lat/lng display |
| pinMap enable | có lat **và** lng |
| write | **—** toàn bộ (RO) |

**Cấm** invent POST/PUT/DELETE · path ≠ `asset/road-assets` · DbContext trên Mobile.Bff · app `:5101`.

## 7. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | analy `list` | **Confirm `list`.** formPattern N/A · **cấm** Grid/Report AC. |
| Detail | sheet riêng? | **Same-slug `?id=`** · **không** enqueue (`GAP-MOB-ACT-07`). |
| Pin map | implement map? | **Reuse `ban-do`** · **không** start (`GAP-MOB-ACT-04`). |
| Filter Kind B | invent chips? | **Cấm** · chỉ SearchText + query passthrough type/zone. |
| Export / FAB / CRUD | web parity? | **Cấm** invent trên slug. |
| demoItems | fallback offline? | **Cấm** · empty/error + retry only (`GAP-MOB-REAL-01`). |
| Kit | dual map | Reuse kit §5 · Design verify · thiếu → `kit_missing_confirm`. |
| Sibling enqueue | action-tree | **none** — detail same-slug · pin reuse. |
| Hash skip | contentHash skip | **Cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`). |
| Tab | analy `tabs: none` | **Confirm** · shell/hub entry only (`GAP-TAB-01`). |
| Step 4b | new endpoint? | **N/A** — reuse GET road-assets. |
| GAP-PO-STORE-01 | signup | **N/A**. |

UNCLEAR field = **none** — không AskQuestion (autoApprove=ON).

## 8. Screens (REQUIRED)

| Surface | Demo | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|------|---------|----------|------------------------------|------------|
| Danh sách tài sản (+ detail RO) | `#sc-tai-san-danh-sach` · zones `AL-03`…`AL-13` · iOS + Android | **List** (+ detail same-slug · không Modal/Sheet) | none | auth gate · GET list · search debounce · pager 50 · row→detail · GET detail · pin ban-do · empty/error/retry | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack: typed CRUD form · FilterBar Kind B · export · PUT · map engine · invent FAB.

Reuse only: `tai-san` (back / entry) · `ban-do` (pin focus) · `trang-chu` (guest login).

Frame: iOS 390×844 · Android 412×915 · safe area · TopBar + search + list/detail + pager không đè notch / home indicator.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | List **mở** (sau auth) · error + retry · **cấm** demoItems · **cấm** full-screen block cứng tab |
| AC-D-02 | GPS deny | **N/A** — GPS display-only trên detail · pin disable !coords · **không** request geolocation mới |
| AC-D-03 | Leave dirty | **N/A** — không form write |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · toast / in-chrome |
| AC-D-05 | Keyboard | Search focus · field ≥16 · dismiss không crash |
| AC-D-06 | Safe area | TopBar + search + list/detail + pager không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** · **cấm** «Có mạng» |
| AC-D-09 | Token | Bearer · chỉ `{BffPrefix}` · guest → gate không GET |
| AC-D-10 | Camera / push / map engine | **N/A** trên slug · map = sibling `ban-do` |
| AC-D-11 | Typography | label/meta **13** · title/field ≥**16** (`GAP-TYP-01`) |
| AC-F-01 | Guest | Empty + Đăng nhập → trang-chu · **không** GET |
| AC-F-02 | Appear auth | GET list page=1 size 50 |
| AC-F-03 | Search | debounce 320ms · page=1 · GET `search` |
| AC-F-04 | Row | `?id=` · GET detail RO |
| AC-F-05 | Detail back | clear id · list |
| AC-F-06 | Pin map | `/ban-do?focus=` · disable !coords · **cấm** start ban-do |
| AC-F-07 | Empty / error | LOOKUP empty/emptyFilter/error + retry · **cấm** fake list |
| AC-F-08 | Pager | prev/next · pageSize 50 |
| AC-F-09 | Dual parity | iOS + Android cùng zones AL-* + LOOKUP copy |
| AC-F-10 | Entry | hub `tai-san` tile Danh sách → push |
| AC-F-11 | Query passthrough | `type`/`zoneOrgCode` từ URL · **cấm** invent chips |
| AC-F-12 | Chrome | **Cấm** watermark / device label / proto-click |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| List/detail fail / offline | Empty/error + retry · optional `LinmToast` · **cấm** native alert (`GAP-PO-LEAVE-01`) |
| Guest | Empty + CTA · không alert |
| Pin !coords | Button disabled · không alert |
| Back list / detail | pop hub / clear id · không confirm |
| Success load | Bind UI · không toast bắt buộc |

## 11. Out of scope (this pack)

- Typed CRUD / PUT / POST / DELETE road-assets trên slug
- Invent Kind B FilterBar / type·zone chips / export / FAB
- Separate detail sheet feature enqueue
- Map engine / GIS overlay trên slug (pin = nav `ban-do` only)
- Sibling thu-thap / AI / điều chỉnh / KCHT implement
- `demoItems` SSOT · watermark · device label
- ERP.* · `mfeStdUrl` · invent path
- Grid AC web / Report AC Lin*
- Re-scan demo HTML (`GAP-PO-DEMO-RESCAN-01`)
- Start siblings · Step 4b / migration / e2e ở role PO
- Overwrite peer `web-rmms-asset-list` / desktop `asset`

## 12. KPI

Danh sách tài sản = hiện trường xem/search/paging tài sản đường + xem chi tiết RO + nhảy bản đồ khi có toạ độ — từ hub tile **Danh sách**. DoD = auth + GET list 50 + search + detail same-slug + pin reuse · **không** omni-CRUD.

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `tai-san-danh-sach` / **`list`** (confirmed) |
| phase_from / phase_to | po **confirmed** → design pending |
| STATUS | `specs/tai-san-danh-sach/STATUS.md` |
| Context / Demo / DI | CTX-01 · DEM **N/A** → Design dual `#sc-tai-san-danh-sach` AL-* · no Excel |
| controlHint / UNCLEAR | §5 · none |
| Screens / Pattern / `devSlash` | List(+detail RO) AL-* · `/agent-dev-ios` + `/agent-dev-android` |
| Grid AC / Report AC | **N/A** — pack list native RO |
| Leave | N/A dirty · error+retry |
| peerStdUrl / reviewUrl | **cấm** `mfeStdUrl` · Design mở dual `file://…/prototype/{ios,android}/index.html#sc-tai-san-danh-sach` + reviewUrl **cả hai** |
| ux-analy | `/mobile-ui-ux-analy` → `ui/ux-analy.md` §1–§9 **REQUIRED** trước `design_confirm` |
| Kit | §5 · verify dual · thiếu → `kit_missing_confirm` |
| BFF | DA-02 · **chỉ** GET `asset/road-assets` + `/{id}` |
| real-data | DA-04 §A+§B PASS · map none · progress refresh only |
| Open questions | §7 đã chốt — Design **không** vẽ CRUD/FilterBar/export/FAB/PUT · **không** demoItems · pin CTA đúng disable !coords |
| Next AskQuestion | autoApprove=ON — `design_confirm` khi Design xong **cả hai** mock + ux-analy + `/review-demo-design-mobile` |
| Next slash | `/agent-design-mobile` |
| Chain this turn | **không** (roleOnly=po · **GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** start:std / mfeStdUrl |

Design: HIG + Material · copy VN LOOKUP · zones AL-03…AL-13 · list+detail same-slug · **cấm** skin Ministry · **cấm** invent FilterBar/FAB/CRUD.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T13:50:00.000Z |
| versionGate | ok |
| status | confirmed |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| taskId | `task_e60266a9` |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
