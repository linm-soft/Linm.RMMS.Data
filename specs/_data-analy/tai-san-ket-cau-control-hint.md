# Control hint — tai-san-ket-cau (mobile · Kết cấu hạ tầng `/tai-san/ket-cau`)

| | |
|---|---|
| feature | `tai-san-ket-cau` |
| title | Kết cấu hạ tầng |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · type-grid browse) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_6a952e6b` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT zones `AK-03`…`AK-06` |
| ctx | `docs/context/features/tai-san-ket-cau.md` · peer cite `web-rmms-asset-kcht.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetKcht/AssetKchtPage.tsx` |
| webRoute | `/tai-san/ket-cau` · alias `/asset/kcht` |
| webCommit | live `AssetKchtPage` · LOOKUP `ASSET_KCHT_LOOKUP_STATIC` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T15:01:00.000Z` |
| thisAction | **Hub type-grid KCHT only** · Live asset-types · client search · tap → list `?type=` · **cấm** typed CRUD · **cấm** invent kcht API |

**Cấm:** invent `api/v1/asset/kcht` · ERP.* · mfeStdUrl · ship tiles từ hardcode 32/36 · watermark · typed CRUD new_page · overwrite peer `web-rmms-asset-kcht` / desktop `asset-kcht-dashboard`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`tai-san-ket-cau-bff-endpoints.md`](tai-san-ket-cau-bff-endpoints.md) | 6 BFF · **không invent** |
| [`tai-san-ket-cau-action-tree.md`](tai-san-ket-cau-action-tree.md) | 7 tree + share |
| [`tai-san-ket-cau-real-data.md`](tai-san-ket-cau-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetKchtPage.tsx` · zones `AK-03`…`AK-06` · ids `akGuestGate` / `akLoading` / `typeTile-{code}` |
| Lookup | `lookupStatic.ts` · `ASSET_KCHT_LOOKUP_STATIC` · `useFormOptions('web-rmms-asset-kcht')` |
| Paths | `paths.ts` · hub `/tai-san` · list `/tai-san/danh-sach?type=` · home `/trang-chu` |
| Entry parent | hub `tai-san` tileKcht · deep-link `/tai-san/ket-cau` |
| API | `assetKchtEndpoint.fetchAssetTypes` · `GET integration/asset-types?page=1&pageSize=200` |
| BE | Integration asset-types · DOMAIN-MAP `web-rmms-asset-kcht` |
| BFF | `AssetTypesMobileController` `[Route("mobile-bff/api/v{v}/integration/asset-types")]` |
| URL-MAP / BY-URL | `/tai-san/ket-cau` · slug `tai-san-ket-cau` · kind **hub** |
| Peer | `web-rmms-asset-kcht` cite only · catalog peer `asset-kcht-32` |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + AssetKchtPage) | Surface |
|----|---------|------------------------------|---------|
| GAP-MOB-TSKC-HUB-01 | slug specs draft · CTX missing | Native `/tai-san/ket-cau` · type-grid hub RO | screen |
| GAP-MOB-TSKC-DATA-01 | — | GET `integration/asset-types` pageSize=200 · **cấm** invent kcht | BFF |
| GAP-MOB-TSKC-NAV-01 | — | tap tile → `tai-san-danh-sach?type=` (**done**) | nav |
| GAP-MOB-TSKC-CRUD-01 | — | **cấm** typed CRUD / FilterBar Kind B / export | pack |
| GAP-MOB-TSKC-SEARCH-01 | client fold search | **không** invent server search API | AK-03 |

**OUT:** invent kcht API · ERP.* · mfeStdUrl · hardcode 32/36 SSOT · gộp hang-muc desktop · POST/PUT/DELETE loại.

## UI control — `#sc-tai-san-ket-cau` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Kết cấu hạ tầng | Text | ≥16 | `LinmTopBar` | LOOKUP `title` |
| navBack | Quay lại | BackButton | 16 | shell / `LinmTopBar` | → hub `tai-san` |
| guestGate | Đăng nhập để xem kết cấu hạ tầng. | EmptyChrome | ≥16 | empty | `akGuestGate` |
| guestLogin | Đăng nhập | PrimaryButton | ≥16 | CTA | `akGuestLogin` → `/trang-chu` |
| search `AK-03` | Tìm loại tài sản… | **SearchText** client | label **13** / field **≥16** | phone search | LOOKUP `search` · fold name/code · **không** API |
| loading | Đang tải… | Text | 13 | status | `akLoading` · first load |
| grid `AK-04` | loại KCHT | HubTile grid | — | `LinmHubTile` / Lazy | Live items · pict `LinmAssetKchtPict` |
| tile `AK-06` | name / code | HubTile | ≥16 | tile | `typeTile-{code}` → list `?type=` |
| empty `AK-05` | Không có loại… / Không tìm thấy… | EmptyChrome | ≥16 | empty | LOOKUP `empty` / `emptyFilter` |
| error `AK-05` | Không tải được danh sách loại | Text + retry | ≥16 | error | LOOKUP `error` |
| btnRetry | Thử lại | Button | 16 | secondary | `errorRetry` · re-GET |
| toastLoadErr | Không tải được danh mục loại… | Toast | 13–16 | Toast | LOOKUP `loadError` · **cấm** alert |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Kết cấu hạ tầng | Text | * | LOOKUP | shell |
| search | Tìm loại… | SearchText | | local fold | **không** query API |
| types[].code | mã loại | Id / data-code | * | GET asset-types | filter empty code |
| types[].name | tên loại | Text | * | GET | tile label `kchtTileLabel` |
| types[].id | id | — | | GET | key fallback |
| empty / error / retry | … | EmptyChrome / Button | | 0 / fail | |
| guestGate / login | … | Empty + CTA | * | auth | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface hub type-grid · không segment. Entry từ hub `tai-san` tile «Kết cấu hạ tầng».

## § Demo dual

demo **N/A**. Dual parity web `AssetKchtPage` / zones AK-* / LOOKUP `web-rmms-asset-kcht`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | Quay lại → `tai-san` | **same** | |
| Title | Kết cấu hạ tầng | **same** | |
| Search | client fold | **same** | |
| Grid | pict + label Live | **same** | |
| Tap | list `?type=` | **same** | cite sibling done |
| Empty/error | + retry / toast | **same** | cấm alert |

**Cấm** invent FAB / export / FilterBar Kind B / GPS trên slug.

## § Filter / toolbar (hub pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | SearchText client `AK-03` · **không** Kind B | parity search · **cấm** invent full Kind B |
| Toolbar export | **không** | **cấm** invent export |
| Toolbar | back only | shell back → hub |
| Grid Kind B | hub tiles · không DES-GRID CRUD | giữ type tiles |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | sibling collect/ai/map |
| camera | no | |
| offline | no | cần BFF GET · error + retry |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → gate · CTA `/trang-chu` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | `akGuestGate` + Đăng nhập → `/trang-chu` · **không** GET |
| Appear signed-in | GET asset-types page=1 pageSize=200 |
| Search | client filter · không re-GET |
| Tile tap | push `tai-san-danh-sach?type={code}` · **không** implement list turn này |
| Empty (0 types) | AK-05 empty |
| Empty filter | AK-05 emptyFilter |
| Error | AK-05 + retry + toast · **cấm** hardcode tiles |
| Back | pop → `tai-san` |
| Leave dirty | N/A (không form write) |

## UNCLEAR

**none** — AssetKchtPage + DOMAIN-MAP Integration + BFF AssetTypesMobileController + BY-URL hub chốt; tap peer list **done**.

## Handoff → PO

- packKind=`hub` · formPattern=N/A (type-grid · no submit) · AC = auth + GET types + search client + grid tiles + empty/error/retry + tap list `?type=`
- peer list = cite `tai-san-danh-sach` **done** · **không** enqueue lại
- **cấm** AC Lưu/submit / invent kcht API / export / CRUD loại

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T15:01:00.000Z |
| contentHash | sha256:tsk6a952e6b+assetKchtPage+asset-types+ak03-06 |
| sources | AssetKchtPage.tsx · lookupStatic.ts · paths.ts · endpoint.ts · AssetTypesMobileController.cs · BY-URL `/tai-san/ket-cau` · CTX peer web-rmms-asset-kcht |
| versionGate | ok |
| taskId | `task_6a952e6b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
