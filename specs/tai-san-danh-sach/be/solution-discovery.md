# SA — Solution — tai-san-danh-sach (mobile · Danh sách tài sản)

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| title | [Mobile] Danh sách tài sản (list + detail RO same-slug) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_0cb3f222`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list** (+detail same-slug) `#sc-tai-san-danh-sach` · AL-03…AL-13 · **cấm** Kind B chips / FAB / export / typed CRUD / Report / `mfeStdUrl` |
| domain | **Asset** · `RoadAssetsController` · `RoadAssetDto` · **cấm** invent `api/v1/tai-san-danh-sach` / `AssetListController` / Finance `api/v1/assets` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-tai-san-danh-sach` · `handoff/design-compact.md` · `task_61479428` · contentHash `sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44` · hashSkip |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_e60266a9` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-danh-sach-control-hint.md` · `tai-san-danh-sach-bff-endpoints.md` · `tai-san-danh-sach-real-data.md` · `tai-san-danh-sach-action-tree.md` · `handoff/data_analy-compact.md` · contentHash `sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44` · `task_cd6e49e5` |
| peer cite | web `web-rmms-asset-list` · mobile peer `asset` list SA (GET same resource) · hub `tai-san` · map `ban-do` · **cấm** overwrite peer packs |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · `yarn e2e-qa-mobile` · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` · skillVersion `2026.11.18.1` · rulesVersion `2026.11.15.2` |
| requestSource | run packet `task_0cb3f222` · `/agent-qldb-workflow-mobile` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_0cb3f222` |
| confirmedBy | agent autoApprove · `task_0cb3f222` |
| updatedAt | `2026-11-19T14:05:00.000Z` |
| thisAction | **List+detail RO** same-slug `/tai-san/danh-sach` · GET list pageSize=50 · search debounce · pager · `?id=` detail · pin → `ban-do?focus=` · **cấm** CRUD/PUT · **cấm** demoItems · **cấm** gộp hub/collect/adjust/AI |

**Cấm:** invent path / fork `RoadAssetDto` mobile-only · app `:5101` · DbContext trên Mobile.Bff · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` / LAN IP store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · Kind B filter / export / FAB · invent `demoItems` SSOT · re-scan demo · Write MFE/native ở role SA · start sibling screens (`GAP-MOB-ACT-01/02/06`) · system `UIAlert` / `AlertDialog` · Step 4b / migration ở role này.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (list/detail = **no write queue** · GET fail → error+retry · **cấm** fake 200 / demoItems).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Asset · `RoadAssetsController` · table `rmms_road_assets` · DOMAIN-MAP Asset |
| API downstream | `GET api/v1/asset/road-assets` · `GET api/v1/asset/road-assets/{id}` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `RoadAssetsMobileController` `[Route("mobile-bff/api/v{v}/asset/road-assets")]` forward → `ApiBase` |
| App | iOS `ApiClient` + Asset repository/use-case · Android Retrofit/`ApiService` · base `{BffBase}/mobile-bff/api/v1` |
| Type label | Client `assetTypeLabel` / `AssetDtoMapper.typeLabel(Type)` — static alias · unknown → raw `type` · **không** GET lookup P1 |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | hub `tai-san` · collect POST · adjust PUT/DELETE · AI · embed map · init-data · summary-by-type · Finance assets · Kind B filter chips |

### Route decision

| | Choice |
|--|--------|
| Slug | `/tai-san/danh-sach` · alias `/asset/list` · **list** + detail same-slug `?id=` |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET asset/road-assets` · `GET asset/road-assets/{id}` (Bearer) |
| Query P1 | `search` (debounce 320ms) · `page` · `pageSize=50` · optional passthrough `type` / `zoneOrgCode` (URL only · **không** chip UI) |
| Nav siblings | back → hub `tai-san` · pin → `ban-do?focus={id}` — **không** API trên pin |
| Step 4b | **N/A** — reuse live Signed GET + BFF · **cấm** `/new-endpoint` · **cấm** migration |
| Rationale | Live Asset list+GetById đủ AL-03…AL-13 · BFF dedicated forward · **cấm** invent list aggregate |

---

## BFF / API contract (từ analy — **cấm** invent)

Nguồn: `_data-analy/tai-san-danh-sach-bff-endpoints.md` · `tai-san-danh-sach-real-data.md` §B · Design confirmed · compact prior.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| List `AL-04` | GET | `asset/road-assets` | `RoadAssetsController` GetList | **yes** · pageSize **50** |
| Search `AL-03` | GET | `asset/road-assets?search=` | same · page=1 | debounce 320ms |
| Pager | GET | same + `page`/`pageSize=50` | same | prev/next |
| Retry list `AL-05` | GET | same query | same | error chrome |
| Detail `AL-11` | GET | `asset/road-assets/{id}` | GetById · XCO | same-slug `?id=` |
| Retry detail `AL-13` | GET | same | same | notFound/loadError |
| Guest gate | — | — | local | `hasAccessToken` · no GET |
| Nav back list | — | — | local | → hub `tai-san` |
| Detail back | — | — | local | clear `?id=` |
| Pin map `AL-12` | — | — | local nav | `/ban-do?focus={id}` · disable nếu !lat/lng |
| Row → detail | — | — | same slug | set `?id=` · GET by id |

### Query (list — web SSOT owner)

| Param | P1 |
|-------|-----|
| `search` | trim · debounce 320ms · optional |
| `page` | 1..N |
| `pageSize` | **50** (khớp web `PAGE_SIZE`) |
| `type` | optional URL passthrough · **không** chip |
| `zoneOrgCode` | optional URL `?zone=` → `zoneOrgCode` · **không** chip |

Optional BE (không bind UI P1): `route` · `kmFrom` · `kmTo` · `orgUnit` · `fromDate` · `toDate`.

### Response shape (live)

List: `ApiResponse<RoadAssetPagedResult>` → `data.items[]` / paging meta.

Detail: `ApiResponse<RoadAssetDto>` → `data`.

| DTO / bind (§B) | Zone P1 |
|-----------------|---------|
| `name` \|\| `code` | row name · detail.name |
| `type` + client typeLabel | row type · detail.type |
| `code` | row code · detail.code |
| `route` / `routeName` | row · detail.route |
| `kmFrom` / `kmTo` | row km · detail.km |
| `status` | detail.status |
| `updatedAt` | detail.updated · display ICT |
| `lat` / `lng` | detail.gps · pin enable |
| `id` | nav key · `?id=` · pin focus |

**Cấm** app fork DTO khác BFF · **cấm** invent path `tai-san-danh-sach`.

### OUT slug P1 (sibling / web)

| Method | Path | Owner |
|--------|------|-------|
| GET | `asset/road-assets/init-data` | form / web |
| GET | `asset/road-assets/summary-by-type` | dashboard |
| POST/PUT/DELETE | `asset/road-assets*` | collect / adjust / AI |
| Web | `web-bff/api/v1/asset/**` | web · mobile = `mobile-bff` |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| `asset.road-assets.read` | GET list + GetById | **reuse** |
| create / update / delete | OUT | **cấm** gọi |

**Cấm** thêm controller/permission trên Mobile.Bff · **cấm** invent permission slug app.

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `RoadAssetsMobileController` forward | **cấm** `AssetListController` local / invent path |
| BE HTTP | `RoadAssetsController` | live GET list + `{id}` |
| Response DTO | `RoadAssetPagedResult` / `RoadAssetDto` | scalars flat |
| HTTP app | Asset repository / use-case (reuse peer `asset` nếu đã có) | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` |
| Type label | client static map | **cấm** second lookup API P1 |
| Empty/error | LOOKUP empty/emptyFilter/loadError + retry | **cấm** `demoItems` SSOT (`GAP-MOB-REAL-02`) |
| Kit | TopBar · Search · List/cards · Pager · ReadonlyField · EmptyChrome · PrimaryButton pin | Design kit_missing **N/A** |
| Hub entry | reuse `tai-san` tile | **cấm** reimplement hub |
| Tab | shell · pack `tabs: none` | **cấm** invent tab (`GAP-TAB-01`) |
| Persist | no-parent-json-field | **không** offline write queue |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE form · `updatedAt` display ICT only | `/review-timezone-implement` | header `X-Timezone` interceptor chung |
| XCO | **xco_get_only** | GET list + GET `/{id}` | `/implement-view-cross-company` | reuse BE XCO · app **cấm** bypass |
| SHARE | **tenant_keep** | đọc existing `rmms_road_assets` · **không** bảng mới | `/implement-shared-table` | migration **không** |
| Offline | **no write queue** · screen **vẫn mở** | GET fail → error+retry · empty 0 rows · **cấm** demoItems / fake 200 | offline-sync | guest → Empty+Login · no GET |
| GPS | **display only** | detail bind lat/lng · pin disable nếu thiếu · **cấm** device GPS request | — | pin = nav `ban-do` |
| Camera | **n/a** | — | — | sibling collect/AI |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên list | GAP-SA-STORE-01 | **cấm** localhost/LAN listing · family `1` **cấm** iPad claim |
| Step 4b | **N/A** | reuse Signed GET | — | **cấm** `/new-endpoint` · **cấm** migration |

AskQuestion (autoApprove=ON · không chờ board): `be_repo_confirm`=`/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `sa_tz_gate=tz_na` · `sa_xco_gate=xco_get_only` · `sa_shared_table=share_tenant` · `solution_confirm=approve` · `2026-11-19T14:05:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** — existing `RoadAssetEntity` / `rmms_road_assets` |
| API shape | `RoadAssetDto` scalars (read-only P1) |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/asset/road-assets` | BE + `RoadAssetsMobileController` | **Giữ** · search/page/pageSize=50 · optional type/zoneOrgCode |
| `GET …/asset/road-assets/{id}` | BE GetById + XCO | **Giữ** · same-slug `?id=` |
| Native `#sc-tai-san-danh-sach` | **DELTA UI** dual list+detail RO | wire hub tile · AL-03…AL-13 |
| `demoItems` / invent path | **không** | **Cấm** |
| POST/PUT/DELETE | live domain | **OUT** — sibling |

---

## FormMode ↔ API

| FormMode | API |
|----------|-----|
| List View | GET list (+ search/pager) |
| Detail RO (`?id=`) | GET `/{id}` |
| Create / Edit | **n/a** — **cấm** PUT/POST trên slug |

---

## Tasks handoff (TL)

| id | owner | note |
|----|-------|------|
| T-IOS-TAI-SAN-DANH-SACH | `/agent-dev-ios` | list+detail RO · pageSize 50 · debounce · pin ban-do · **cấm** demoItems |
| T-AND-TAI-SAN-DANH-SACH | `/agent-dev-android` | parity dual |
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
| generatedAt | 2026-11-19T14:05:00.000Z |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| analyHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| versionGate | ok |
| taskId | `task_0cb3f222` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
