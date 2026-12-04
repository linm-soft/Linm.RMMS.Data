# SA — Solution — giam-sat-tai-san (mobile hub · Thông tin tài sản)

| Field | Value |
|-------|-------|
| feature | `giam-sat-tai-san` |
| title | [Mobile] Thông tin tài sản · BY-URL `/giam-sat/tai-san` |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_5cc64b68`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/giam-sat/tai-san` · SuperviseAssetDashPage SSOT · **cấm** Kind A–G list/CRUD · **cấm** invent `SuperviseAssetController` |
| domain | **Gis** `summary-by-type` · **không** AssetHub / ERP / road-assets summary primary |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| peer | ≠ AssetHub `tai-san` · ≠ `cuc-tai-san` · **cấm** gộp slug · **cấm** primary `asset/road-assets/summary-by-type` |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-supervise-asset-dash` · `real_view_parity=v1` · `handoff/design-compact.md` · `task_1308c045` |
| prior · po | **confirmed** · `po/requirement.md` · LABEL-01 / NAV-01 closed · `handoff/po-compact.md` · `task_4526fedc` |
| prior · data_analy | **confirmed** · `_data-analy/giam-sat-tai-san-*.md` · BFF `GET gis/summary-by-type` · `handoff/data_analy-compact.md` · `task_fece9d2c` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e / build ở role SA |
| versionGate | `ok` |
| taskId | `task_5cc64b68` |
| confirmedBy | agent autoApprove · `task_5cc64b68` |
| updatedAt | `2026-11-20T02:10:00.000Z` |
| thisAction | **Hub Giám sát · Thông tin tài sản** only · Live total + typeRow · guest/empty/error+Retry · sibling list/map = **nav cite done** |

**Cấm:** invent `api/v1/giam-sat-tai-san` / dash aggregate · `SuperviseAssetController` trên BFF · fork DTO · app `:5101` · DbContext trên BFF · CRUD / FilterBar / export · map-on-slug · POST · bind primary `asset/road-assets/summary-by-type` · gộp AssetHub `tai-san` / `cuc-tai-san` · invent label API (LABEL-01 = **client** map) · ERP.* · `mfeStdUrl` / `yarn start:std` · WebView HTML · native alert · fake counts · invent control/API · Write MFE/native ở SA · Step 4b / migration / e2e ở role này · re-scan demo · `localhost` store listing (`GAP-SA-STORE-01`).

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Gis `GisMapController.GetSummaryByType` — **không** RMMS `giam-sat-tai-san` controller |
| API host | Gis summary-by-type — **DONE** live |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · proxy catch-all `gis/*` · **không** SuperviseAssetController |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | sibling `tai-san-danh-sach` (nav) · `ban-do` (segMap) · `giam-sat` (back) · `dang-nhap` (guest) · AssetHub · `cuc-tai-san` |

### Route decision

| | Choice |
|--|--------|
| Slug | `giam-sat-tai-san` → **hub** · zones GSTS-00…07 · `#sc-supervise-asset-dash` · guestGate |
| App prefix | `mobile-bff/api/v1` |
| App paths (hub) | `GET gis/summary-by-type` (+ optional `zoneOrgCode=` P1 omit) |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent dash ctrl |
| Rationale | Live Gis summary-by-type đủ total + type rows — **cấm** invent hub API · **cấm** road-assets summary primary |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Dash load | `GisMapController` `[HttpGet("summary-by-type")]` | URL-MAP `/giam-sat/tai-san` · web `gisEndpoint.getSummaryByType` |
| BFF HTTP | `MobileApiProxyController` catch-all | **cấm** local SuperviseAssetController |
| Response DTO | Gis summary wire (totalCount/sum · items type/count/assetCode) | reuse · **cấm** invent aggregate |
| LABEL-01 | client `assetTypeLabel` / icon map | **cấm** invent label API |
| HTTP app | repository / use-cases via BFF | **cấm** URLSession/OkHttp trong View · **cấm** VM→raw HTTP |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` interceptor |
| Kit | TopBar · Segment · ListRow/RichCard · Empty+CTA · Error+Retry · Toast | Design `kit_missing_confirm` **N/A** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Peer | ≠ `tai-san` AssetHub · ≠ `cuc-tai-san` | **keep separate** · **cấm** gộp |

---

## BFF / API contract (cite data_analy · hash skip)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| Guest gate | — | — | local `hasAccessToken` · CTA `/dang-nhap` | **PASS** · **không** GET |
| Load dash GSTS-04/05 | `GET gis/summary-by-type` | proxy | `GisMapController.GetSummaryByType` | **PASS** |
| Optional zone | `GET gis/summary-by-type?zoneOrgCode=` | proxy | same | P1 web thường **omit** |
| Retry | same GET | proxy | same | **PASS** |
| Seg map | — | — | local nav → `/ban-do` | cite done |
| Type row | — | — | local nav → `/tai-san/danh-sach?type=` | cite done |
| Parent back | — | — | local nav → `/giam-sat` | cite |
| `asset/road-assets/summary-by-type` | — | — | — | **OUT** · **cấm** primary |
| List/map GIS layers | sibling | — | — | **OUT** owner |

### DTO bind

| Wire | UI |
|------|-----|
| `totalCount` / sum items | totalLabel/Count GSTS |
| `items[].type` / `assetCode` | typeRow key · query `?type=` |
| `items[].count` | typeRow count · **cấm** fake |
| client LABEL-01 | typeRow title/icon từ map local · **cấm** label API |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| Gis summary-by-type read (Bearer JWT) | GET dash | **reuse** |
| road-assets / AssetHub write | sibling / peer | **không** gọi |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | GET summary — **không** DATE filter UI | `/review-timezone-implement` | header `X-Timezone` interceptor chung |
| XCO | **xco_na** | **không** GET/{id} View trên hub | `/implement-view-cross-company` | tenant từ session · **cấm** query company khác |
| SHARE | **n/a** | **không** bảng mới pack này | `/implement-shared-table` | schema **DONE** · hub chỉ đọc |
| Offline | **no queue** · hub **vẫn mở** | GET fail → empty/error+Retry · guest static | offline-sync | **cấm** block hub · **cấm** enqueue · **cấm** native alert |
| GPS | **n/a** | — | — | map = `ban-do` sibling |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |
| Step 4b | **N/A** | không endpoint mới | — | reuse Gis live |
| Migration | **none** | — | — | **cấm** `Schema_*` |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-20T02:10:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** |
| Child tables this pack (BE) | **n/a** — read existing Gis |
| Client store | segment list selected · last total/rows optional memory · **không** persist dash BE |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-20)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/gis/summary-by-type` | `GisMapController.GetSummaryByType` | **Giữ** · total + typeRow · empty → Empty · fail → Error+Retry |
| Guest gate | local `hasAccessToken` | **Giữ** · CTA → `dang-nhap` · **không** GET |
| Seg list/map | local | **Giữ** · list = stay · map → `ban-do` |
| Type row tap | local nav | **Giữ** → `tai-san-danh-sach?type=` |
| LABEL-01 | client map | **Giữ** · **cấm** invent label API |
| `SuperviseAssetController` / invent path | **không** | **Cấm** tạo |
| `asset/road-assets/summary-by-type` | peer/other | **Cấm** primary bind |
| Native hub GSTS-00…07 | **DELTA UI** iOS + Android | wire kit · guest + staff · **không** DELTA API |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub staff `#sc-supervise-asset-dash` GSTS-00…07 | title · seg · total · typeRow* · empty/err | query Gis summary | **không** form entity |
| Guest gate | login CTA | static + nav | **không** |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Thông tin tài sản | — | LOOKUP | NavTitle |
| navBack | Giám sát | — | nav | → `giam-sat` |
| guest*/Login | Đăng nhập… | — | nav | → `dang-nhap` · no GET |
| segList | Danh sách | — | local | stay on hub |
| segMap | Bản đồ | — | nav | → `ban-do` cite done |
| totalLabel/Count | Tổng số | totalCount / sum | `gis/summary-by-type` | Live · **cấm** fake |
| typeRow* | loại · count | type/assetCode · count | items[] | → list?type= · LABEL-01 client |
| empty* | (empty) | — | Empty | 0 rows · **cấm** fake |
| err*/Retry | lỗi · Thử lại | — | Error+Retry | re-GET · toast OK |
| toast.* | Lỗi tải | — | LinmToast | **cấm** alert |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · read-only GET trên appear (+ Retry).

**Cấm** invent DTO hub aggregate / label API.

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Permission: Bearer user JWT (guest = không gọi GET).  
Tenant: `X-Company-Id` từ session.  
Errors: fail → Error+Retry + optional toast · **cấm** native alert · **cấm** full-screen block hub · **cấm** fake counts.

### API-01: GET gis/summary-by-type

| | |
|--|--|
| Purpose | Hub dash — tổng số + đếm theo loại |
| Permission | Bearer · proxy |
| BFF | proxy → `api/v1/gis/summary-by-type` |
| Downstream | `GisMapController.GetSummaryByType` |
| Query P1 | (omit) · optional `zoneOrgCode=` |
| Field map | `totalCount`/sum → total · `items[]` → typeRow* · empty → Empty |
| Form surfaces | GSTS-04/05 · Retry |
| gates.tz / xco / shared | n/a |
| Migration | **none** |

---

## Dev / TL handoff (ids)

| Task id | Owner | Scope |
|---------|-------|-------|
| T-IOS-GIAM-SAT-TAI-SAN | Dev iOS | Hub `#sc-supervise-asset-dash` · guest · GET · LABEL-01 · nav siblings · dual chrome |
| T-AND-GIAM-SAT-TAI-SAN | Dev Android | same parity · Material chrome |
| T-BE-* | — | **n/a** · Step 4b N/A |

devSlash: `/agent-dev-ios` + `/agent-dev-android`  
next: `/agent-tl-mobile` · e2e queued `/agent-qa*` only.

### Dual chrome (cite Design)

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | text «Giám sát» | up/icon |
| Zones | GSTS-00…07 · guestGate | same ids |
| reviewUrl | `…/prototype/ios/index.html#sc-supervise-asset-dash` | `…/prototype/android/index.html#sc-supervise-asset-dash` |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T02:10:00.000Z |
| versionGate | ok |
| taskId | `task_5cc64b68` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
