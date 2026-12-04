# SA — Solution — tai-san (mobile hub)

| Field | Value |
|-------|-------|
| feature | `tai-san` |
| title | [Mobile] Tài sản · BY-URL `/tai-san` |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_8c6e3da3`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/tai-san` · alias `/asset` · web AssetHubPage SSOT · **cấm** Kind A–G list/CRUD · **cấm** invent `AssetHubController` |
| domain | **Integration** (road-routes · asset-types) × **AiVision** (asset-candidates Draft) · **không** domain AssetHub / ERP |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| peer | cite `asset-hub` / web AssetHubPage · **≠** `cuc-tai-san` Activity · **cấm** overwrite peer |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-tai-san` · `real_view_parity=v1` · `task_dbab16ca` |
| prior · po | **confirmed** · `po/requirement.md` · GAP-F-TS-01/02 chốt · `task_9fa7e897` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-*.md` · BFF 3 GET proxy · `task_75549978` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e / build ở role SA |
| versionGate | `ok` |
| taskId | `task_8c6e3da3` |
| confirmedBy | agent autoApprove · `task_8c6e3da3` |
| updatedAt | `2026-11-19T13:25:00.000Z` |
| thisAction | **Hub Tài sản** only · sibling tiles = toast `pending_confirm` · rowGis **nav** `ban-do` done |

**Cấm:** invent `api/v1/asset-hub` / wallet org / hub aggregate · `AssetHubController` trên BFF · fork DTO · app `:5101` · DbContext trên BFF · CRUD `asset/road-assets` trên hub · gộp `cuc-tai-san` · ERP.* · `mfeStdUrl` / `yarn start:std` · WebView HTML · native alert · hardcode wallet «32» · invent control/API · Write MFE/native ở SA · Step 4b / migration / e2e ở role này · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · `localhost` store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · overwrite peer `asset-hub`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Integration catalog + AiVision candidates — **không** RMMS `asset-hub` controller |
| API host | Integration `RoadRoutes` / `AssetTypes` + AiVision candidates — **DONE** live |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · proxy catch-all `integration/*` · `ai-vision/*` · **không** AssetHubController |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | sibling `tai-san-ket-cau` · `tai-san-danh-sach` · `tai-san-thu-thap` · `tai-san-ai` · `tai-san-dieu-chinh` · `tai-san-ai-hitl` · `ban-do` (cite done) · `cuc-tai-san` |

### Route decision

| | Choice |
|--|--------|
| Slug | `tai-san` → **hub** · zones AH-02…AH-07 · `#sc-tai-san` · guestGate |
| App prefix | `mobile-bff/api/v1` |
| App paths (hub) | `GET integration/road-routes/search` · `GET integration/asset-types` · `GET ai-vision/asset-candidates?status=Draft` |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent asset-hub |
| Rationale | Live Integration + AiVision đủ wallet + pending strip — **cấm** invent hub summary |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Wallet title | `RoadRoutesController` search | page=1 pageSize=1 · first row · empty/fail → `—` (GAP-F-TS-01) |
| Wallet count | `AssetTypesController` | `totalCount` Live · **cấm** «32» (GAP-F-TS-02) |
| AI pending | AiVision `asset-candidates` | `status=Draft` · pageSize=20 · empty → ẩn AH-07 |
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View · **cấm** VM→raw HTTP |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` interceptor |
| Kit | TopBar · Wallet · HubTile · ListRow · Toast · Empty+CTA | Design `kit_missing_confirm` **N/A** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Peer | `asset-hub` cite · **≠** `cuc-tai-san` | **keep separate** · **cấm** overwrite |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | GET search/types/candidates — **không** DATE filter UI | `/review-timezone-implement` | header `X-Timezone` interceptor chung |
| XCO | **xco_na** | **không** GET/{id} View trên hub | `/implement-view-cross-company` | tenant từ session · **cấm** query company khác |
| SHARE | **n/a** | **không** bảng mới pack này | `/implement-shared-table` | schema **DONE** · hub chỉ đọc |
| Offline | **no queue** · hub **vẫn mở** | GET fail → `—` / toast · guest static | offline-sync | **cấm** block hub · **cấm** enqueue «tai-san» |
| GPS | **n/a** | — | — | map = `ban-do` sibling |
| Camera | **n/a** | — | — | AI sibling |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T13:25:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | Integration scalars · AiVision candidate list scalars |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-19)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/integration/road-routes/search` | `RoadRoutesController.Search` | **Giữ** · wallet title AH-03 · page=1 pageSize=1 · empty/fail → `—` |
| `GET …/integration/asset-types` | `AssetTypesController` | **Giữ** · wallet subtitle AH-04 `totalCount` · **cấm** hardcode |
| `GET …/ai-vision/asset-candidates?status=Draft` | AiVision candidates | **Giữ** · AH-07 strip · 0 → ẩn · CTA → `tai-san-ai-hitl` toast/pending |
| Guest gate | local `hasAccessToken` | **Giữ** · CTA → `trang-chu` · **không** GET staff |
| Reload | re-GET 3 | **Giữ** · `btnReload` |
| `AssetHubController` / `api/v1/asset-hub` | **không** | **Cấm** tạo |
| Native hub AH-02…AH-07 | **DELTA UI** iOS + Android | wire kit · guest + staff · **không** DELTA API |
| Tile taps (5) | pending_confirm | toast VN label · **cấm** start sibling |
| rowGis | ban-do **done** | **nav** bản đồ · **cấm** invent GIS trên hub |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub staff `#sc-tai-san` AH-02…AH-07 | title · wallet · 5 tiles · rowGis · pending | query Integration + AiVision | **không** form entity |
| Guest gate | login CTA | static + nav | **không** |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Tài sản | — | LOOKUP | TopBar |
| navBack | Trang chủ | — | nav | → `trang-chu` |
| btnReload | Làm mới | — | re-GET 3 | IconButton |
| guestGate/Login | Đăng nhập… | — | nav | → `trang-chu` · no GET |
| walletTitle | Tuyến / Hồ sơ | first route row | `road-routes/search` | GAP-F-TS-01 · fail → `—` |
| walletSub | Số loại | `totalCount` | `asset-types` | GAP-F-TS-02 · **cấm** «32» |
| tileKcht | Kết cấu HT | — | toast | → `tai-san-ket-cau` pending |
| tileList | Danh sách | — | toast | → `tai-san-danh-sach` pending |
| tileCollect | Thu thập | — | toast | → `tai-san-thu-thap` pending |
| tileAi | AI nhận diện | — | toast | → `tai-san-ai` pending |
| tileAdjust | Điều chỉnh | — | toast | → `tai-san-dieu-chinh` pending |
| rowGis | Xem bản đồ | — | nav | → `ban-do` **done** |
| pendingStrip | Bản nháp AI | Draft candidates | `asset-candidates` | AH-07 ẩn khi 0 |
| pendingCta | Xử lý… | — | toast/nav | → `tai-san-ai-hitl` pending |
| toast.* | Lỗi tải | — | LinmToast | **cấm** alert |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · read-only GET catalog trên appear (+ reload).

**Cấm** invent DTO hub aggregate / org wallet.

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Permission: Bearer user JWT (guest = không gọi 3 GET).  
Tenant: `X-Company-Id` từ session.  
Errors: fail → `—` / ẩn AH-07 + `LinmToast` · **cấm** native alert · **cấm** full-screen block hub.

### API-01: GET integration/road-routes/search

| | |
|--|--|
| Purpose | Wallet title — first tuyến |
| Permission | Bearer · proxy |
| BFF | proxy → `api/v1/integration/road-routes/search` |
| Downstream | `RoadRoutesController.Search` |
| Query P1 | `page=1` · `pageSize=1` |
| Field map | first `code`/`name` → walletTitle · empty/fail → `—` |
| Form surfaces | AH-03 |
| gates.tz / xco / shared | n/a |
| Migration | **none** |

### API-02: GET integration/asset-types

| | |
|--|--|
| Purpose | Wallet subtitle — Live `totalCount` |
| Permission | Bearer · proxy |
| BFF | proxy → `api/v1/integration/asset-types` |
| Downstream | `AssetTypesController` |
| Query P1 | `page=1` · `pageSize=1` (đọc `totalCount`) |
| Field map | `totalCount` → walletSub · **cấm** hardcode «32» |
| Form surfaces | AH-04 |
| gates | n/a |
| Migration | **none** |

### API-03: GET ai-vision/asset-candidates?status=Draft

| | |
|--|--|
| Purpose | Pending AI strip AH-07 |
| Permission | Bearer · proxy |
| BFF | proxy → `api/v1/ai-vision/asset-candidates` |
| Downstream | AiVision candidates |
| Query P1 | `status=Draft` · `page=1` · `pageSize=20` |
| Field map | list length / summary → pending* · 0 → ẩn zone |
| Form surfaces | AH-07 |
| gates | n/a |
| Migration | **none** |

**Cấm trên hub:** invent `asset-hub/*` · CRUD `asset/road-assets` · sibling write · ERP.* · web-bff prefix.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner slug |
|---------|-------------|------------|
| navBack / guestLogin | nav **Trang chủ** | `trang-chu` |
| btnReload | re-GET API-01…03 | in-page |
| tileKcht…Adjust (5) | toast VN label | sibling `pending_confirm` |
| rowGis | **nav** Bản đồ | `ban-do` **done** |
| pendingCta | toast / stub | `tai-san-ai-hitl` pending |
| Tab / shell | shell-tabs | **không** enqueue |

**Cấm** nav stub giả màn sibling · **cấm** start `pending_confirm` (`GAP-MOB-ACT-06`) · **cấm** `UIAlert` / `AlertDialog`.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-F-TS-01 | walletTitle = first road-routes row · empty/fail `—` |
| GAP-F-TS-02 | walletSub = Live `totalCount` · **cấm** «32» |
| GAP-MOB-ACT-01/02 | **none** — 1 hub · sibling = riêng slug · **≠** cuc-tai-san |
| GAP-MOB-ACT-03/06 | Sibling giữ `pending_confirm` · toast only · rowGis nav done |
| GAP-MOB-ACT-07 | **không** enqueue submit trên hub |
| GAP-MOB-BFF-01 | **không** hàng mới — Integration + AiVision live đủ |
| GAP-SA-STORE-01 | **cấm** localhost/LAN · family `1` **cấm** iPad claim |
| GAP-SA-JSON-01/02 | **none** — không parent JSON |
| Step 4b / T-BE-* | **N/A** |
| Peer asset-hub | cite · **cấm** overwrite · **≠** cuc-tai-san |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/TaiSan/*` | `presentation/feature/taiSan/*` |
| Use cases | `SearchRoadRoutes` · `FetchAssetTypesCount` · `FetchDraftCandidates` | same |
| Repository | Integration + AiVision thin repos | same |
| State | guest/staff · wallet · pending · toast · loadError | same |
| DI | `AppContainer` wire VM | Hilt ViewModel |
| Offline | appear: parallel GET (staff) · fail → `—`/toast · **cấm** block | same |

**Cấm** WebView HTML · watermark · hardcode production wallet khi API success.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `tai-san` / **`hub`** |
| solution_confirm | **approve** |
| FormMode↔API | hub N/A · API-01…03 read-only on appear + reload |
| Gates | TZ=`tz_na` · XCO=`xco_na` · SHARE=`n/a` |
| BFF | `GET integration/road-routes/search` · `GET integration/asset-types` · `GET ai-vision/asset-candidates?status=Draft` · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-TAI-SAN` · `T-AND-TAI-SAN` · `T-KIT` **n/a** · `T-BE` **n/a** |
| Kit | reuse dual map — **không** `implement_kit` |
| Nav | sibling tiles → toast · rowGis → `ban-do` · guest → `trang-chu` |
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
| generatedAt | 2026-11-19T13:25:00.000Z |
| versionGate | ok |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
