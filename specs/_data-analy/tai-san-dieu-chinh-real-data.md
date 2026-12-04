# Real-data bind — tai-san-dieu-chinh (mobile)

| | |
|---|---|
| feature | `tai-san-dieu-chinh` |
| agent | `agent-data-analy-mobile` |
| packKind | `list` |
| mode | `feature_context` |
| taskId | `task_d77828c2` |
| at | `2026-11-19T15:36:23.000Z` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Asset · `RoadAssetsMobileController` GET + DELETE |
| bffAlign | khớp `tai-san-dieu-chinh-bff-endpoints.md` · GET `asset/road-assets` + DELETE `/{id}` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` · URL-MAP `/tai-san/dieu-chinh` · `AssetAdjustPage.tsx` · BFF table | LOOKUP `empty` / `emptyFilter` | LOOKUP `loadError` / `error` + retry · toast |
| `api` (delete) | DELETE `asset/road-assets/{id}` · SoftDelete · `IsActive=false` | — | LOOKUP `toast.deleteFail` · giữ row |
| `catalog` (labels) | `lookupStatic.ts` `ASSET_ADJUST_LOOKUP_STATIC` · `useFormOptions('web-rmms-asset-adjust')` | — | — |
| `nav` | Sửa → `paths.peerDetail(id)` · hub back | thiếu id → stay | — |
| `derived` (auth) | `hasAccessToken()` · guest → `paths.home` | — | Navigate home/login |
| `seedCite` | DB road assets Asset domain | empty OK | Dev/QA seed nếu AC cần ≥1 row |

**CTX:** `docs/context/features/tai-san-dieu-chinh.md` · peer `asset-adjust.md`. **Cấm** invent list mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | Bớt hoặc sửa tài sản | Text | LOOKUP `title` | **—** | — | yes | gap |
| search | Tìm mã / loại / tuyến… | SearchText | LOOKUP `search` | query → GET `search` | — | yes | gap |
| items[].code | Mã | Text | — | `asset/road-assets` → `code` | — | yes | gap |
| items[].type | Loại | Text | — | → `type` | — | yes | gap |
| items[].route | Tuyến | Text | — | → `routeName` \|\| `route` | — | yes | gap |
| items[].id | key | — | — | → `id` | DELETE path / nav | yes | gap |
| page / pageSize | Trang | Pagination | LOOKUP `page.prev/next` | GET `page`/`pageSize=50` | — | yes | gap |
| empty | Không có tài sản đang hoạt động | EmptyChrome | LOOKUP `empty` | **—** (0 items) | — | yes | gap |
| emptyFilter | Không tìm thấy… | EmptyChrome | LOOKUP `emptyFilter` | **—** (search 0) | — | yes | gap |
| errorMsg | Không tải được danh sách | Text | LOOKUP `error`/`loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `error.retry` | re-GET | — | yes | gap |
| btnEdit | Sửa | Button | LOOKUP `action.edit` | **—** nav peer `?id=` | — | yes | gap |
| btnRemove | Bớt | Button | LOOKUP `action.remove` | open modal | cache id+code | yes | gap |
| mdTitle | Xác nhận bớt tài sản | ModalTitle | LOOKUP `confirm.title` | **—** | — | yes | gap |
| mdBody | Bớt … {code}? | ModalBody | LOOKUP `confirm.body` | **—** | display code | yes | gap |
| mdCancel | Hủy | Button | LOOKUP `confirm.cancel` | **—** | — | yes | gap |
| mdConfirm | Bớt | Button | LOOKUP `confirm.ok` | DELETE `asset/road-assets/{id}` | path id | yes | gap |
| toastOk | Đã bớt tài sản | Toast | LOOKUP `toast.deleteOk` | after DELETE 200 | — | yes | gap |
| toastFail | Không bớt được… | Toast | LOOKUP `toast.deleteFail` | after DELETE fail | — | yes | gap |

**write field** chỉ DELETE path id (soft). **pageSize=50**. §B path **khớp** BFF table — **không** invent resource · **không** PUT.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ASSET_ADJUST_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-asset-adjust')` | file cite | Dropdown cứng copy khác page |
| road-assets | GET `asset/road-assets` · DELETE `/{id}` | DB Asset domain | in-app `demoItems` SSOT |

## §D — Map / vẽ

`map: none` trên slug. Sửa nav peer list (peer có pin) — **không** bind map engine trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `items[]` | GET list DTO | soft-delete remove + refresh | GET appear/search/pager · DELETE confirm | cards |
| `pending` | local modal | user Bớt / Hủy | — | AA-08 |
| Offline / fail | — | network | — | empty/error + toast · **cấm** fake 200 |
| PUT edit | — | — | PUT | **OUT** P1 UI |

`progress: none` lifecycle entity — list refresh + soft-delete.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật GET · Sửa peer · Bớt soft» · AC search/pager50/modal/empty/error · auth |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/PUT/export |
| SA | **không** migration list · giữ path `asset/road-assets` GET+DELETE · Step 4b N/A |
| Dev iOS+Android | **cấm** mock array SSOT · load BFF · pageSize 50 · soft DELETE · Sửa peer |

## § Empty / fail

| Case | UI |
|------|-----|
| 0 rows | empty `empty` / `emptyFilter` |
| Network / 4xx GET | error `loadError` + retry · toast · **cấm** fallback demoItems |
| DELETE fail | toast `toast.deleteFail` · giữ row / modal theo UX |
| Offline | error path · không ship hardcode list |
| Guest | Empty + Đăng nhập · không GET |

## Cấm

- Watermark / «bản Gói N»  
- Fake success khi GET/DELETE fail  
- Invent mobile-only path `asset-adjust` / Finance `assets`  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Ship `demoItems` khi BFF live (**GAP-MOB-REAL-02**)  
- Hard delete  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T15:36:23.000Z` |
| contentHash | sha256:tsdc-rd-20261119a |
| versionGate | ok |
| taskId | `task_d77828c2` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
