# Control hint — tai-san-dieu-chinh (mobile · Bớt hoặc sửa `/tai-san/dieu-chinh`)

| | |
|---|---|
| feature | `tai-san-dieu-chinh` |
| title | Bớt hoặc sửa tài sản |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_d77828c2` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AssetAdjustPage.tsx` zones `AA-03`…`AA-08` |
| ctx | `docs/context/features/tai-san-dieu-chinh.md` · peer cite `asset-adjust.md` · `tai-san-danh-sach.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetAdjust/AssetAdjustPage.tsx` |
| webRoute | `/tai-san/dieu-chinh` · alias `/asset/adjust` |
| webCommit | `aeb925f656c806a46ec5321503a7d927befff50f` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T15:36:23.000Z` |
| thisAction | **List + soft DELETE + Sửa→peer detail** · search debounce · pager 50 · **cấm** typed CRUD / PUT form / invent Kind B filter |

**Cấm:** invent API ngoài `GET|DELETE asset/road-assets` · ERP.* · mfeStdUrl · ship list từ `demoItems` · watermark · typed CRUD new_page · PUT trên slug · overwrite peer `asset-adjust` / `tai-san-danh-sach`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`tai-san-dieu-chinh-bff-endpoints.md`](tai-san-dieu-chinh-bff-endpoints.md) | 6 BFF · **không invent** |
| [`tai-san-dieu-chinh-action-tree.md`](tai-san-dieu-chinh-action-tree.md) | 7 tree + share |
| [`tai-san-dieu-chinh-real-data.md`](tai-san-dieu-chinh-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetAdjustPage.tsx` · zones `AA-03`…`AA-08` · guest/loading/pager |
| Lookup | `lookupStatic.ts` · `ASSET_ADJUST_LOOKUP_STATIC` · `useFormOptions('web-rmms-asset-adjust')` |
| Paths | `paths.ts` · `ASSET_ADJUST_BASE` / hub `/tai-san` / peer detail `/tai-san/danh-sach?id=` |
| Entry parent | hub `tai-san` tile adjust · alias `/asset/adjust` |
| API | `assetAdjustEndpoint.fetchList` / `softDelete` · `ROAD_ASSETS=/asset/road-assets` |
| BE | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` |
| BFF | `RoadAssetsMobileController` `[Route("mobile-bff/api/v{v}/asset/road-assets")]` · `[HttpDelete("{id}")]` |
| URL-MAP | `/tai-san/dieu-chinh` · slug `tai-san-dieu-chinh` · kind **list** · `GET` + `DELETE` |
| BY-URL | `tai-san-dieu-chinh` · list · yes |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + AssetAdjustPage) | Surface |
|----|---------|--------------------------------|---------|
| GAP-MOB-TSDC-LIST-01 | slug specs draft | Native route `/tai-san/dieu-chinh` · list+actions | screen |
| GAP-MOB-TSDC-DATA-01 | — | GET `asset/road-assets` · search/page/`pageSize=50` | BFF |
| GAP-MOB-TSDC-DEL-01 | — | DELETE soft `{id}` · modal AA-08 · toast | modal+API |
| GAP-MOB-TSDC-EDIT-01 | — | Sửa → peer `tai-san-danh-sach?id=` · **cấm** PUT | nav |
| GAP-MOB-TSDC-CRUD-01 | — | **cấm** typed CRUD / PUT form new_page | pack |
| GAP-MOB-TSDC-FILTER-01 | debounce search | **cấm** invent Kind B FilterBar / export | toolbar |

**OUT:** invent path · ERP.* · mfeStdUrl · `demoItems` · PUT form · hard delete · system confirm · gộp collect/AI.

## UI control — `#sc-tai-san-dieu-chinh` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | ≥16 | `LinmTopBar` | LOOKUP `title` |
| navBack | Quay lại | BackButton | 16 | shell / `LinmTopBar` | → hub `tai-san` |
| guestGate | Đăng nhập để bớt hoặc sửa tài sản. | EmptyChrome | ≥16 | empty | `aaGuestGate` |
| guestLogin | Đăng nhập | PrimaryButton | ≥16 | CTA | → `/trang-chu` |
| search `AA-03` | Tìm mã / loại / tuyến… | **SearchText** debounce 320ms | label **13** / field **≥16** | phone search | LOOKUP `search` · **không** LinErpListFilterBar |
| list `AA-04` | danh sách tài sản | List | — | `LinmList` / LazyColumn | GET road-assets · PAGE_SIZE **50** |
| row.code | Mã | Text | ≥16 | primary | `code` |
| row.type | Loại | Text | 13 | meta | `type` |
| row.route | Tuyến | Text | 13 | meta | `routeName` \|\| `route` |
| btnEdit `AA-07` | Sửa | SecondaryButton / TextButton | 13–16 | | nav `tai-san-danh-sach?id=` · **cấm** PUT |
| btnRemove `AA-06` | Bớt | DangerButton / TextButton | 13–16 | | open AA-08 · **cấm** system alert |
| empty `AA-05` | Không có tài sản… / Không tìm thấy… | EmptyChrome | ≥16 | empty | LOOKUP `empty` / `emptyFilter` |
| error `AA-05` | Không tải được danh sách | Text + retry | ≥16 | error | LOOKUP `error` / `loadError` |
| btnRetry | Thử lại | Button | 16 | secondary | re-GET |
| loading | Đang tải… | Progress | — | chrome | LOOKUP `loading` |
| pager | Trước / Sau | Pagination | 13 | prev/next | pageSize **50** |
| mdTitle `AA-08` | Xác nhận bớt tài sản | ModalTitle | 17 | dialog | LOOKUP `confirm.title` |
| mdBody | Bớt (soft-delete) tài sản {code}?… | ModalBody | 13 | | `{code}` bind |
| mdCancel | Hủy | SecondaryButton | 16 | | close · block while deleting |
| mdConfirm | Bớt | PrimaryButton (danger) | 16 | | DELETE `{id}` · refresh list |
| toastOk | Đã bớt tài sản | Toast | 13–16 | | after DELETE 200 |
| toastFail | Không bớt được tài sản. Thử lại. | Toast | 13–16 | | after DELETE fail · **cấm** fake ok |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Bớt hoặc sửa tài sản | Text | * | LOOKUP | shell |
| search | Tìm kiếm | SearchText | | local debounce → GET `search` | trim · reset page=1 |
| items[].code/type/route | row | Text | | GET list | |
| items[].id | key | — | * | GET list | DELETE + Sửa nav |
| btnEdit | Sửa | Button | | local nav peer | **không** API |
| btnRemove | Bớt | Button | | open modal | |
| mdConfirm | Bớt | Button | * | DELETE | soft IsActive |
| page / pageSize | phân trang | Pagination | * | GET | pageSize=**50** |
| empty / error / retry | … | EmptyChrome / Text / Button | | 0 / fail | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface list(+modal) · không segment. Entry từ hub `tai-san` tile adjust.

## § Demo dual

Cùng copy VN từ `ASSET_ADJUST_LOOKUP_STATIC` · cùng zones `AA-*` · cùng auth gate · cùng row actions · cùng pageSize 50 · cùng soft DELETE modal. **Cấm** invent FAB / export / PUT form / hard delete.

## § Filter / toolbar (list pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | debounce SearchText `AA-03` · **không** `LinErpListFilterBar` Kind B | parity search · **cấm** invent full Kind B |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Grid Kind B full | **không** — phone list + row actions | cards + pager · không DES-GRID CRUD |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | **không** pin trên adjust |
| camera | no | |
| offline | no | GET/DELETE fail → toast/error · **cấm** fake 200 |
| map | no | Sửa → peer list detail (có pin) · **không** map trên slug |
| biometric | no | |
| push | no | |
| token | **required** | guest → login / home |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Empty + CTA Đăng nhập → `/trang-chu` |
| Appear signed-in | GET list page=1 |
| Search debounce | page=1 · GET `search` |
| Sửa | nav `/tai-san/danh-sach?id=` · reuse peer |
| Bớt | open AA-08 · confirm → DELETE · toast · refresh |
| Hủy modal | close · giữ list |
| Empty | empty / emptyFilter (+ retry nếu error) |
| Error / 4xx | error + retry · toast loadError · **cấm** demoItems |
| Pager | prev/next · re-GET |
| Back | pop → `tai-san` |
| Leave dirty | N/A (không PUT form) |

## UNCLEAR

**none** — web page + URL-MAP + `RoadAssetsController` + `RoadAssetsMobileController` chốt GET list + DELETE soft.

## Handoff → PO

- packKind=`list` · formPattern=N/A (list + soft-delete modal) · AC = auth + search + GET list + cards + pager50 + Sửa peer + Bớt soft + empty/error
- Sửa = reuse `tai-san-danh-sach` · **không** enqueue sheet
- DELETE = cùng slug modal · **không** enqueue submit feature
- **cấm** AC Lưu/PUT typed CRUD / invent Kind B filter / export trên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T15:36:23.000Z` |
| contentHash | sha256:tsdc-ch-20261119a |
| sources | AssetAdjustPage.tsx · lookupStatic.ts · paths.ts · endpoint.ts · RoadAssetsMobileController.cs · URL-MAP `/tai-san/dieu-chinh` |
| versionGate | ok |
| taskId | `task_d77828c2` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
