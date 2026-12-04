# SA — Solution — trang-chu (mobile hub)

| Field | Value |
|-------|-------|
| feature | `trang-chu` |
| title | [Mobile] Trang chủ |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_2a52ee21`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/trang-chu` · web HomePage SSOT · **cấm** Kind A–G web list · **cấm** `HomeController` |
| domain | **Auth** (profile enrich) × **Notification** (overview prefetch) × **Integration** (road-routes · asset-types) · **không** domain Home |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual prototype · `real_view_parity=v1` · `task_86e7affd` |
| prior · po | **confirmed** · `po/requirement.md` · `task_4a28611b` |
| prior · data_analy | **confirmed** · `_data-analy/trang-chu-*.md` · contentHash `sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_2a52ee21` |
| confirmedBy | agent autoApprove · `task_2a52ee21` |
| updatedAt | `2026-11-18T12:05:00.000Z` |
| thisAction | **Hub Trang chủ** only · sibling route = backlog `pending_confirm` · peer pack `home` **keep separate** |

**Cấm:** invent `api/v1/home` / org-unit / hub aggregate · `HomeController` / `TrangChuController` · fork DTO · app `:5001` / `:5101` · gộp sibling screens (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · WebView HTML · overwrite peer `home`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Auth users/me (+ enrich) · Notification overview · Integration catalog — **không** RMMS `home` / wallet controller |
| API host | Auth package + RMMS Integration/Notification — **DONE** live |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · Auth rewrite + `AuthProfileEnrichMiddleware` · proxy catch-all `notification/*` · `integration/*` |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | mọi sibling (`dang-nhap` · `web-rmms-role-gate` · `tuan-duong` · `van-de-moi` · `giam-sat-*` · `tuan-kiem` · `cong-viec` · `van-de` · `tai-san` · `luu-tru` · `nghiem-thu` · `thong-bao`) |

### Route decision

| | Choice |
|--|--------|
| Slug | `trang-chu` → **hub** · zones HM-00…HM-06 · LAY-SUP · guest `#sc-faq` / privacy |
| App prefix | `mobile-bff/api/v1` |
| App paths (hub) | `GET auth/profile` · `GET notification/overview` · `GET integration/road-routes/search` · `GET integration/asset-types` |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** `HomeController` |
| Rationale | Live Auth + Notification + Integration đủ hero / prefetch / wallet — **cấm** invent hub aggregate |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Profile | Auth BFF `GetProfile` + enrich | `fullName` · `roleCaps` · jobTitle* · **cấm** clone AuthController |
| Org pill | JWT `companyId` | **cấm** invent org-unit API |
| Signal | OS net | 4 hạng · **cấm** «Có mạng» |
| Notify overview | proxy `notification/overview` | prefetch / loadError · badge UI owner shell/`thong-bao` |
| Wallet title | `RoadRoutesController` search | page=1 pageSize=1 |
| Wallet count | `AssetTypesController` | `totalCount` |
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View · **cấm** VM→ApiClient trực tiếp |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` interceptor |
| Kit | `LinmHomeGrid` · `LinmQuickActions` · `LinmWalletCard` · `LinmHomeTile` · `LinmQuickItem` · `LinmSectionLabel` · `LinmToast` · SignalQuality | Design `kit_missing_confirm` **N/A** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Peer | pack `home` | **keep separate** · **cấm** overwrite |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | GET profile/overview/search — **không** DATE filter UI | `/review-timezone-implement` | header `X-Timezone` interceptor chung |
| XCO | **xco_na** | **không** GET/{id} View trên hub | `/implement-view-cross-company` | tenant từ session · **cấm** query company khác |
| SHARE | **n/a** | **không** bảng mới pack này | `/implement-shared-table` | schema **DONE** · hub chỉ đọc |
| Offline | **no queue** · hub **vẫn mở** | GET fail → guest/static / demo wallet / toast | offline-sync | **cấm** block hub · **cấm** enqueue «trang-chu» |
| GPS | **n/a** | — | — | sibling packs |
| Camera | **n/a** | — | — | sibling |
| Push | **n/a** | overview prefetch only · **không** `targetUrl` owner | — | badge UI → `thong-bao` |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-18T12:05:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | Auth scalars · Notification overview scalars · Integration scalars |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-18)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/auth/profile` | Auth NuGet + rewrite + enrich | **Giữ** · HM-00 StaffHero `fullName` · `roleCaps` filter tiles |
| `GET …/notification/overview` | proxy → Notification | **Giữ** · prefetch parallel · fail → loadError toast · badge UI **không** DoD hub |
| `GET …/integration/road-routes/search` | `RoadRoutesController.Search` | **Giữ** · wallet title · page=1 pageSize=1 · fail/empty → demo title |
| `GET …/integration/asset-types` | `AssetTypesController` | **Giữ** · wallet subtitle `totalCount` · fail → demo count |
| Org / signal | JWT + OS | **Giữ** · **cấm** invent API |
| Guest FAQ/privacy | static local | **Giữ** · **không** BFF |
| `HomeController` / `api/v1/home` | **không** | **Cấm** tạo |
| Native hub HM-00…HM-06 | **DELTA UI** iOS + Android | wire kit · guest + staff · **không** DELTA API |
| Sibling taps | pending_confirm | toast VN label · **cấm** start sibling |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub staff HM-00…HM-06 | hero · signal · view chip · quick · supervise · grid · wallet | query Auth + Notification + Integration + JWT/OS | **không** form entity |
| Guest + `#sc-faq` / privacy | login CTA · FAQ · privacy | static + nav | **không** |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| profile.fullName | Họ tên / Khách | `fullName` | GET `auth/profile` | guest → Khách |
| orgSignal | company + signal | `companyId` + OS | JWT + SignalQuality | 4 hạng |
| activeView | View chip | roleCaps / view | local chip | toast **Chọn vai trò** → `web-rmms-role-gate` |
| guestLoginCta | Đăng nhập | — | nav | → `dang-nhap` pending |
| guestFaq/privacy | FAQ / Privacy | — | static sheet | `#sc-faq` · `#sc-privacy` · no API |
| qaPatrolPoint | Điểm tuần | — | toast | → `tuan-duong` |
| qaIncidentNew | Ghi sự cố | — | toast | → `van-de-moi` |
| supervise* | Giám sát * | — | toast | → `giam-sat-*` |
| grid* | Nghiệp vụ tiles | roleCaps filter | toast | sibling pending |
| walletAsset | Hồ sơ tài sản | route + `totalCount` | search + asset-types | → `tai-san` toast |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · read-only GET catalog trên appear.

**Cấm** invent DTO hub aggregate / org wallet.

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Permission: Bearer user JWT (guest = không gọi staff GETs).  
Tenant: `X-Company-Id` từ session.  
Errors: fail → demo/static + optional `LinmToast` · **cấm** native alert · **cấm** full-screen block hub.

### API-01: GET auth/profile

| | |
|--|--|
| Purpose | Staff hero — tên · roleCaps · enrich jobTitle |
| Permission | Bearer · Auth package |
| BFF | rewrite `web-bff/api/v{version}/auth` + `AuthProfileEnrichMiddleware` |
| Downstream | Auth `users/me` · enrich RMMS gate |
| Form surfaces | hub staff HM-00 |
| Field map | `fullName` · roleCaps → tile visibility |
| gates.tz | n/a |
| gates.xco | n/a |
| gates.shared | n/a |
| Context | `docs/context/features/trang-chu.md` |
| Demo | N/A mobile · web HomePage StaffHero |
| data-import | **n/a** (hub) |
| Migration | **none** |

### API-02: GET notification/overview

| | |
|--|--|
| Purpose | Prefetch notify / loadError signal |
| Permission | Bearer · proxy |
| BFF | proxy catch-all → Notification domain |
| Downstream | notification overview |
| Form surfaces | hub appear (parallel) |
| Field map | overview scalars · badge UI **owner** shell/`thong-bao` |
| gates | n/a |
| Migration | **none** |

### API-03: GET integration/road-routes/search

| | |
|--|--|
| Purpose | Wallet title tuyến |
| Permission | Bearer · proxy |
| BFF | proxy → `api/v1/integration/road-routes/search` |
| Downstream | `RoadRoutesController.Search` |
| Query P1 | `page=1` · `pageSize=1` |
| Field map | first `code`/`name` → wallet title · empty/fail → demo |
| gates | n/a |
| Migration | **none** |

### API-04: GET integration/asset-types

| | |
|--|--|
| Purpose | Wallet subtitle — số loại catalog |
| Permission | Bearer · proxy |
| BFF | proxy → `api/v1/integration/asset-types` |
| Downstream | `AssetTypesController` |
| Query P1 | `page=1` · `pageSize=1` (đọc `totalCount`) |
| Field map | `totalCount` → wallet subtitle |
| gates | n/a |
| Migration | **none** |

**Cấm trên hub:** `notification/inbox` · `PUT auth/profile` · `POST auth/logout` · `asset/*` · `patrol/*` · `incident/*` · `maintenance/*` · mọi sibling write.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner slug |
|---------|-------------|------------|
| guestLoginCta | toast / nav stub **Đăng nhập** | `dang-nhap` pending |
| guestFaq/privacy | open local sheet | in-page |
| activeView | toast **Chọn vai trò** | `web-rmms-role-gate` pending |
| qaPatrolPoint | toast **Điểm tuần** | `tuan-duong` pending |
| qaIncidentNew | toast **Ghi sự cố** | `van-de-moi` pending |
| supervise* / grid* / walletAsset | toast VN label | sibling pending (action-tree) |
| Tab Trang Chủ | shell-tabs | **không** enqueue |

**Cấm** nav stub giả màn sibling · **cấm** start `pending_confirm` (`GAP-MOB-ACT-06`) · **cấm** `UIAlert` / `AlertDialog`.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-MOB-ACT-01/02 | **none** — 1 hub · sibling = riêng slug |
| GAP-MOB-ACT-03/06 | Sibling giữ `pending_confirm` · toast only |
| GAP-MOB-ACT-07 | **không** enqueue submit trên hub |
| GAP-MOB-BFF-01 | **không** hàng mới — Auth + Notification + Integration live đủ |
| GAP-SA-STORE-01 | **cấm** localhost/LAN · family `1` **cấm** iPad claim |
| GAP-SA-JSON-01/02 | **none** — không parent JSON |
| Step 4b / T-BE-* | **N/A** |
| Peer `home` | keep separate · **cấm** overwrite |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/TrangChu/*` (hoặc Home hub pack này) | `presentation/feature/trangChu/*` |
| Use cases | `FetchAuthProfile` · `FetchNotificationOverview` · `SearchRoadRoutes` · `FetchAssetTypesCount` | same |
| Repository | Auth + Notification + Integration thin repos | same |
| State | guest/staff · roleCaps · wallet · toast · loadError | same |
| DI | `AppContainer` wire VM | Hilt ViewModel |
| Offline | appear: parallel GET (staff) · fail → demo/static · **cấm** block | same |

**Cấm** WebView HTML · watermark · hardcode production wallet khi API success.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `trang-chu` / **`hub`** |
| solution_confirm | **approve** |
| FormMode↔API | hub N/A · API-01…04 read-only on appear |
| Gates | TZ=`tz_na` · XCO=`xco_na` · SHARE=`n/a` |
| BFF | `GET auth/profile` · `GET notification/overview` · `GET integration/road-routes/search` · `GET integration/asset-types` · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-TRANG-CHU` · `T-AND-TRANG-CHU` · `T-KIT` **n/a** · `T-BE` **n/a** |
| Kit | reuse dual map — **không** `implement_kit` |
| Nav | sibling → toast nhãn · guest sheets local |
| Verify (Dev) | iOS `xcodegen` + `xcodebuild` · Android `assembleDebug` · BFF `dotnet build` — **cấm** e2e ở SA |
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
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T12:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
