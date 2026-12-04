# SA — Solution — tai-san-dieu-chinh (mobile · Bớt hoặc sửa tài sản)

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| title | [Mobile] Bớt hoặc sửa tài sản (list + soft DELETE · Sửa→peer) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_5aee7129`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list** (+soft-delete modal) `#sc-tai-san-dieu-chinh` · AA-03…AA-08 · **cấm** Kind B chips / FAB / export / typed CRUD/PUT / Report / `mfeStdUrl` |
| domain | **Asset** · `RoadAssetsController` · `RoadAssetDto` · **cấm** invent `api/v1/tai-san-dieu-chinh` / `AssetAdjustController` / Finance `api/v1/assets` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-tai-san-dieu-chinh` · `handoff/design-compact.md` · `task_dfe05c96` · contentHash `sha256:tsdc-ch-20261119a` · hashSkip |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_78408d6a` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-dieu-chinh-control-hint.md` · `tai-san-dieu-chinh-bff-endpoints.md` · `tai-san-dieu-chinh-real-data.md` · `tai-san-dieu-chinh-action-tree.md` · `handoff/data_analy-compact.md` · contentHash `sha256:tsdc-ch-20261119a` · `task_d77828c2` |
| peer cite | web `web-rmms-asset-adjust` · mobile peer `tai-san-danh-sach` (Sửa) · hub `tai-san` · **cấm** overwrite peer packs |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · `yarn e2e-qa-mobile` · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` · skillVersion `2026.11.18.1` · rulesVersion `2026.11.15.2` |
| requestSource | run packet `task_5aee7129` · `/agent-qldb-workflow-mobile` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_5aee7129` |
| confirmedBy | agent autoApprove · `task_5aee7129` |
| updatedAt | `2026-11-19T15:50:00.000Z` |
| thisAction | **List + soft DELETE** same-slug `/tai-san/dieu-chinh` · GET list pageSize=50 · search debounce · pager · AA-08 DELETE soft · Sửa → `tai-san-danh-sach?id=` · **cấm** PUT/typed CRUD · **cấm** demoItems · **cấm** gộp hub/collect/list/AI |

**Cấm:** invent path / fork `RoadAssetDto` mobile-only · app `:5101` · DbContext trên Mobile.Bff · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` / LAN IP store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · Kind B filter / export / FAB · invent `demoItems` SSOT · re-scan demo · Write MFE/native ở role SA · start sibling screens (`GAP-MOB-ACT-01/02/06`) · system `UIAlert` / `AlertDialog` · hard delete · Step 4b / migration ở role này.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (list = **no write queue** · DELETE cần online · GET/DELETE fail → error+retry/toastFail · **cấm** fake 200 / demoItems).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Asset · `RoadAssetsController` · table `rmms_road_assets` · DOMAIN-MAP Asset |
| API downstream | `GET api/v1/asset/road-assets` · `DELETE api/v1/asset/road-assets/{id}` (soft · `IsActive=false`) |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `RoadAssetsMobileController` `[Route("mobile-bff/api/v{v}/asset/road-assets")]` GET + `[HttpDelete("{id}")]` forward → `ApiBase` |
| App | iOS `ApiClient` + Asset repository/use-case · Android Retrofit/`ApiService` · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | hub `tai-san` · collect POST · list detail GET/PUT · AI · init-data · summary-by-type · Finance assets · Kind B filter chips · hard delete |

### Route decision

| | Choice |
|--|--------|
| Slug | `/tai-san/dieu-chinh` · alias `/asset/adjust` · **list** + soft-delete modal |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET asset/road-assets` · `DELETE asset/road-assets/{id}` (Bearer) |
| Query P1 | `search` (debounce 320ms) · `page` · `pageSize=50` · **cấm** Kind B chip UI |
| Nav siblings | back → hub `tai-san` · Sửa → `tai-san-danh-sach?id=` — **không** API trên Sửa |
| Step 4b | **N/A** — reuse live Signed GET+DELETE + BFF · **cấm** `/new-endpoint` · **cấm** migration |
| Rationale | Live Asset list + SoftDelete đủ AA-03…AA-08 · BFF dedicated forward · **cấm** invent AdjustController |

---

## BFF / API contract (từ analy — **cấm** invent)

Nguồn: `_data-analy/tai-san-dieu-chinh-bff-endpoints.md` · `tai-san-dieu-chinh-real-data.md` §B · Design confirmed · compact prior.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| List `AA-04` | GET | `asset/road-assets` | `RoadAssetsController` GetList · active-only | **yes** · pageSize **50** |
| Search `AA-03` | GET | `asset/road-assets?search=` | same · page=1 | debounce 320ms |
| Pager | GET | same + `page`/`pageSize=50` | same | prev/next |
| Retry list `AA-05` | GET | same query | same | error chrome |
| Bớt confirm `AA-08` | DELETE | `asset/road-assets/{id}` | `SoftDeleteAsync` · `IsActive=false` | soft · toast · refresh |
| Sửa `AA-07` | — | — | local nav | → `tai-san-danh-sach?id=` · **không** API |
| Guest gate | — | — | local | `hasAccessToken` · no GET |
| Nav back | — | — | local | → hub `tai-san` |
| Toast ok / err | — | — | local UI | LOOKUP toast.* · toastFail giữ row |

### Query (list — web SSOT owner)

| Param | P1 |
|-------|-----|
| `search` | trim · debounce 320ms · optional |
| `page` | 1..N |
| `pageSize` | **50** (khớp web `PAGE_SIZE` / `AssetAdjustPage`) |

Optional BE (không bind UI P1): `type` · `zoneOrgCode` · `route` · `kmFrom` · `kmTo` · `orgUnit` · `fromDate` · `toDate`.

### Response shape (live)

List: `ApiResponse<RoadAssetPagedResult>` → `data.items[]` / paging meta.

| DTO / bind (§B) | Zone P1 |
|-----------------|---------|
| `id` | row key · DELETE path · Sửa nav |
| `code` | row + confirm `{code}` |
| `type` | row type |
| `routeName` / `route` | row route |
| `isActive` | GET active-only (server) |
| `name` · `kmFrom` · `status` · lat/lng | **OUT** P1 row adjust |

**Cấm** app fork DTO khác BFF · **cấm** invent path `tai-san-dieu-chinh` / `asset-adjust`.

### OUT slug P1 (sibling / web)

| Method | Path | Owner |
|--------|------|-------|
| GET | `asset/road-assets/{id}` | peer `tai-san-danh-sach` detail |
| POST | `asset/road-assets` | `tai-san-thu-thap` |
| PUT | `asset/road-assets/{id}` | **OUT** adjust UI P1 |
| GET | `asset/road-assets/init-data` | form / web |
| GET | `asset/road-assets/summary-by-type` | dashboard |
| Web | `web-bff/api/v1/asset/**` | web · mobile = `mobile-bff` |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| `asset.road-assets.read` | GET list | **reuse** |
| `asset.road-assets.delete` (soft) | DELETE `{id}` | **reuse** live SoftDelete |
| create / update | OUT | **cấm** gọi PUT/POST trên slug |

**Cấm** thêm controller/permission trên Mobile.Bff · **cấm** invent permission slug app · **cấm** hard delete.

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `RoadAssetsMobileController` forward | **cấm** `AssetAdjustController` local / invent path |
| BE HTTP | `RoadAssetsController` | live GET list + DELETE soft |
| Response DTO | `RoadAssetPagedResult` / `RoadAssetDto` | scalars flat · row P1 = code/type/route |
| HTTP app | Asset repository / use-case (reuse peer Asset client) | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` |
| Empty/error | LOOKUP empty/emptyFilter/loadError + retry | **cấm** `demoItems` SSOT (`GAP-MOB-REAL-02`) |
| Soft-delete UX | Modal AA-08 · toast LOOKUP · refresh | **cấm** system alert · **cấm** silent delete |
| Kit | TopBar · Search · List/cards · Pager · EmptyChrome · Modal · Primary/Danger Button | Design kit_missing **N/A** |
| Hub entry | reuse `tai-san` tile | **cấm** reimplement hub |
| Sửa peer | reuse `tai-san-danh-sach?id=` | **cấm** embed detail/PUT trên adjust |
| Tab | shell · pack `tabs: none` | **cấm** invent tab (`GAP-TAB-01`) |
| Persist | no-parent-json-field | **không** offline write queue · DELETE online-only |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE form | `/review-timezone-implement` | header `X-Timezone` interceptor chung |
| XCO | **xco_get_delete** | GET list + DELETE soft `{id}` | `/implement-view-cross-company` | reuse BE XCO · app **cấm** bypass |
| SHARE | **tenant_keep** | đọc/soft-delete existing `rmms_road_assets` · **không** bảng mới | `/implement-shared-table` | migration **không** |
| Offline | **no write queue** · screen **vẫn mở** | GET fail → error+retry · DELETE offline → toastFail giữ row · empty 0 rows · **cấm** demoItems / fake 200 | offline-sync | guest → Empty+Login · no GET |
| GPS | **n/a** | **không** bind lat/lng row P1 · **cấm** device GPS | — | peer list owns GPS display |
| Camera | **n/a** | — | — | sibling collect/AI |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên list | GAP-SA-STORE-01 | **cấm** localhost/LAN listing · family `1` **cấm** iPad claim |
| Step 4b | **N/A** | reuse Signed GET+DELETE | — | **cấm** `/new-endpoint` · **cấm** migration |

AskQuestion (autoApprove=ON · không chờ board): `be_repo_confirm`=`/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `sa_tz_gate=tz_na` · `sa_xco_gate=xco_get_delete` · `sa_shared_table=share_tenant` · `solution_confirm=approve` · `2026-11-19T15:50:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** — existing `RoadAssetEntity` / `rmms_road_assets` |
| API shape | `RoadAssetDto` scalars (list bind) · DELETE soft flag |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/asset/road-assets` | BE + `RoadAssetsMobileController` | **Giữ** · search/page/pageSize=50 |
| `DELETE …/asset/road-assets/{id}` | BE SoftDelete + BFF `[HttpDelete]` | **Giữ** · AA-08 soft · toast · refresh |
| Native `#sc-tai-san-dieu-chinh` | **DELTA UI** dual list + confirm | wire hub tile · AA-03…AA-08 |
| Sửa nav | peer `tai-san-danh-sach` | **Giữ** · `?id=` · **không** PUT |
| `demoItems` / invent path | **không** | **Cấm** |
| PUT / hard delete | live domain / none | **OUT** |

---

## FormMode ↔ API

| FormMode | API |
|----------|-----|
| List View | GET list (+ search/pager) |
| Soft-delete confirm (AA-08) | DELETE `/{id}` soft |
| Create / Edit | **n/a** — Sửa = peer nav · **cấm** PUT trên slug |

---

## Tasks handoff (TL)

| id | owner | note |
|----|-------|------|
| T-IOS-TAI-SAN-DIEU-CHINH | `/agent-dev-ios` | list + soft DELETE modal · pageSize 50 · debounce · Sửa peer · **cấm** demoItems |
| T-AND-TAI-SAN-DIEU-CHINH | `/agent-dev-android` | parity dual |
| T-BE-* | **n/a** | Step 4b N/A |

Next: `/agent-tl-mobile` · e2eQa queued → `/agent-qa*` only.

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T15:50:00.000Z |
| contentHash | sha256:tsdc-ch-20261119a |
| analyHash | sha256:tsdc-ch-20261119a |
| versionGate | ok |
| taskId | `task_5aee7129` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
