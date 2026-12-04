# SA — Solution — tai-san-ket-cau (mobile · Kết cấu hạ tầng)

| Field | Value |
|-------|-------|
| feature | `tai-san-ket-cau` |
| title | [Mobile] Kết cấu hạ tầng · BY-URL `/tai-san/ket-cau` |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_60a525c4`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub type-grid · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** type-grid · `#sc-tai-san-ket-cau` · AK-03…AK-06 · **cấm** typed CRUD · **cấm** Kind B FilterBar/export/FAB · **cấm** invent `asset/kcht` · **cấm** `mfeStdUrl` |
| domain | **Integration** · `AssetTypesController` · asset-types catalog · **cấm** invent KchtController / ERP.* / Finance assets |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `AssetTypesMobileController` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-tai-san-ket-cau` · `handoff/design-compact.md` · `task_48689364` · hashSkip |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · AC-01…09 · `task_1af5dc01` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-ket-cau-control-hint.md` · `tai-san-ket-cau-bff-endpoints.md` · `tai-san-ket-cau-real-data.md` · `tai-san-ket-cau-action-tree.md` · `handoff/data_analy-compact.md` · `task_6a952e6b` |
| peer cite | web `web-rmms-asset-kcht` · AssetKchtPage · parent hub `tai-san` · sibling list `tai-san-danh-sach` (**done**) · **≠** asset-kcht-dashboard hang-muc · **cấm** overwrite peer |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · `yarn e2e-qa-mobile` · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` · skillVersion `2026.11.18.1` · rulesVersion `2026.11.15.2` |
| requestSource | run packet `task_60a525c4` · `/agent-qldb-workflow-mobile` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_60a525c4` |
| confirmedBy | agent autoApprove · `task_60a525c4` |
| updatedAt | `2026-11-19T15:45:00.000Z` |
| thisAction | **Hub type-grid KCHT** only · GET Live asset-types · client search · tile → list?type= · **cấm** CRUD · **cấm** hardcode 32/36 · **cấm** invent `asset/kcht` |

**Cấm:** invent path `api/v1/asset/kcht` / `KchtController` · fork DTO mobile-only · app `:5101` · DbContext trên Mobile.Bff · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` / LAN IP store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · Kind B filter / export / FAB · hardcode tile count · re-scan demo · Write MFE/native ở role SA · start sibling screens ngoài nav cite (`GAP-MOB-ACT-01/02/06`) · system `UIAlert` / `AlertDialog` · Step 4b / migration ở role này.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no write queue** · GET fail → error+retry · **cấm** fake 200 / demoItems).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Integration · asset-types catalog · DOMAIN-MAP Integration · **cấm** ERP.* |
| API downstream | `GET api/v1/integration/asset-types?page=1&pageSize=200` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `AssetTypesMobileController` `[Route("mobile-bff/api/v{v}/integration/asset-types")]` forward → `ApiBase` |
| App | iOS `ApiClient` + Integration/AssetTypes repository/use-case · Android Retrofit/`ApiService` · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | hub parent `tai-san` · list sibling `tai-san-danh-sach` · collect/adjust/AI · hang-muc dashboard · CRUD asset-types · init-data / alias-map |

### Route decision

| | Choice |
|--|--------|
| Slug | `/tai-san/ket-cau` · alias `/asset/kcht` · **hub** type-grid · zones AK-03…AK-06 · `#sc-tai-san-ket-cau` · guestGate · loading |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET integration/asset-types` (Bearer) · query `page=1` · `pageSize=200` |
| Search | **client fold** name/code · **không** API search |
| Nav siblings | back → `tai-san` · guest → `trang-chu` · tile → `tai-san-danh-sach?type={code}` (**done**) — **không** API trên nav |
| Step 4b | **N/A** — reuse live Signed GET + BFF · **cấm** `/new-endpoint` · **cấm** migration |
| Rationale | Live Integration asset-types đủ grid AK-04 · BFF dedicated forward · **cấm** invent kcht aggregate |

---

## BFF / API contract (từ analy — **cấm** invent)

Nguồn: `_data-analy/tai-san-ket-cau-bff-endpoints.md` · real-data §B · Design confirmed · compact prior.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| Type grid `AK-04` | GET | `integration/asset-types?page=1&pageSize=200` | Integration asset-types | **yes** · Live tiles |
| Retry `AK-05` | GET | same | same | error chrome + toast |
| Search `AK-03` | — | — | local fold | name/code client |
| Guest gate | — | — | local | `hasAccessToken` · no GET · CTA → `trang-chu` |
| Nav back | — | — | local | → hub `tai-san` |
| Tile tap `AK-06` | — | — | local nav | `tai-san-danh-sach?type=` |

### Query (catalog — web SSOT owner)

| Param | P1 |
|-------|-----|
| `page` | **1** |
| `pageSize` | **200** (`endpoint.ts` / AssetKchtPage) |

### Response shape (live)

`ApiResponse` paged → `data.items[]` / `totalCount` (wallet peer nếu reuse).

| DTO / bind (§B) | Zone P1 |
|-----------------|---------|
| `name` | tile title |
| `code` | tile subtitle · nav `?type=` |
| `id` | stable key (optional) |
| pict / icon hint | HubTile pict (Design kit) |

**Cấm** app fork DTO khác BFF · **cấm** invent path `asset/kcht` · **cấm** hardcode 32/36 tiles.

### OUT slug P1 (sibling / web)

| Method | Path | Owner |
|--------|------|-------|
| GET | `integration/asset-types/init-data` | form / web — **không** bind hub |
| GET | `integration/asset-types/alias-map` | alias — **không** bind hub |
| GET | `integration/asset-types/{id}` | detail loại — **không** trên hub |
| POST/PUT/DELETE | `integration/asset-types*` | CRUD master — **cấm** |
| GET | `asset/road-assets` | sibling list · cite `tai-san-danh-sach` |
| Web | `web-bff/api/v1/integration/**` | web · mobile = `mobile-bff` |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| Integration asset-types read (reuse) | GET catalog | **reuse** |
| create / update / delete | OUT | **cấm** gọi |

**Cấm** thêm controller/permission trên Mobile.Bff · **cấm** invent permission slug app.

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `AssetTypesMobileController` forward | **cấm** invent `KchtController` / local aggregate |
| BE HTTP | Integration `AssetTypes` | live GET pageSize=200 |
| Response DTO | asset-types paged scalars | flat · **cấm** parent JSON |
| HTTP app | Integration/AssetTypes repository · use-case | **cấm** URLSession/OkHttp trong View · **cấm** VM→raw HTTP |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` |
| Empty/error | LOOKUP empty / loadError + retry + toast | **cấm** `demoItems` · **cấm** system alert |
| Kit | TopBar · SearchText · HubTile+pict · EmptyChrome · Retry | Design kit_missing **N/A** |
| Hub entry | reuse parent `tai-san` tile | **cấm** reimplement parent hub |
| List exit | cite `tai-san-danh-sach` (**done**) | **cấm** reimplement list |
| Tab | shell · pack `tabs: none` | **cấm** invent tab (`GAP-TAB-01`) |
| Persist | no-parent-json-field | **không** offline write queue |
| Peer | `web-rmms-asset-kcht` cite · **≠** hang-muc dashboard | **keep separate** |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | GET catalog — **không** DATE filter UI | `/review-timezone-implement` | header `X-Timezone` interceptor chung |
| XCO | **xco_na** | **không** GET/{id} View trên hub | `/implement-view-cross-company` | tenant từ session · **cấm** query company khác |
| SHARE | **n/a** | **không** bảng mới pack này | `/implement-shared-table` | schema **DONE** · hub chỉ đọc |
| Offline | **no queue** · hub **vẫn mở** | GET fail → emptyError + retry + toast · guest static | offline-sync | **cấm** enqueue «tai-san-ket-cau» · **cấm** fake 200 |
| GPS | **n/a** | — | — | map/list siblings |
| Camera | **n/a** | — | — | AI sibling |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T15:45:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | Integration asset-types scalars (name/code/id) |
| Offline write | **none** · GET-only hub |

---

## Native surfaces (Dev next — **cấm** Write native ở SA)

| Platform | Surface | Notes |
|----------|---------|-------|
| iOS | Feature `TaiSanKetCau` · route `/tai-san/ket-cau` | TopBar + Search + LazyVGrid HubTile · ApiClient GET |
| Android | Feature `TaiSanKetCau` · same route | TopBar + Search + Grid HubTile · Retrofit GET |
| Guest | Empty+CTA Login | → `trang-chu` · **không** GET |
| Loading | akLoading | skeleton/spinner |
| Empty | no types / search miss | LOOKUP empty |
| Error | load fail | retry + toast · **cấm** alert |
| Nav | back / tile | `tai-san` · `tai-san-danh-sach?type=` |

devSlash: `/agent-dev-ios` + `/agent-dev-android` · **cấm** mfeStdUrl · **cấm** WebView HTML proto.

---

## Tasks for Team-Lead (ids)

| id | owner | deps | note |
|----|-------|------|------|
| T-TSKC-01 | iOS + Android | SA confirmed | Screen hub type-grid AK-03…AK-06 · route `/tai-san/ket-cau` |
| T-TSKC-02 | iOS + Android | T-01 | Wire GET `integration/asset-types?page=1&pageSize=200` · map name/code/pict |
| T-TSKC-03 | iOS + Android | T-02 | Client search fold · empty/error/retry+toast · guest gate |
| T-TSKC-04 | iOS + Android | T-01 | Nav back → `tai-san` · tile → `tai-san-danh-sach?type=` · guest → `trang-chu` |
| T-TSKC-05 | QA | T-01…04 | scenarios AC-01…09 · e2e-qa-mobile dual · **queued** |

Step 4b / migration / `/new-endpoint`: **N/A**.

---

## DoR — SA PASS

- [x] Design confirmed + compact
- [x] BFF contract từ analy · **không** invent API
- [x] Architecture native dual + Integration domain
- [x] Gates TZ/XCO/SHARE/Offline/GPS/Store chốt
- [x] solution_confirm=approve (autoApprove)
- [x] handoff compact `handoff/sa-compact.md`
- [x] STATUS pipeline SA → confirmed · next team-lead

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T15:45:00.000Z |
| contentHash | sha256:tsk60a525c4+assetTypes+ak03-06+hubTypeGrid |
| versionGate | ok |
| taskId | `task_60a525c4` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
