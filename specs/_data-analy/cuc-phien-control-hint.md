# Control hint — cuc-phien (mobile · Tuần kiểm list)

| | |
|---|---|
| feature | `cuc-phien` |
| title | Tuần kiểm |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** (STATUS · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_870db933` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `CucInspectListPage.tsx` `data-testid=cuc-inspect` |
| ctx | **MISSING** `docs/context/features/cuc-phien.md` — cite web + URL-MAP · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucInspectListPage.tsx` |
| webRoute | `/cuc/phien` · `CucInspectListPage` |
| webCommit | `aeb925f656c806a46ec5321503a7d927befff50f` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T15:41:55.000Z` |
| thisAction | **List phiên tuần kiểm theo khu + kỳ** only · entry từ `cuc-van-hanh` tile inspect · **cấm** gộp mở đợt / sổ / findings |

**Cấm:** invent API ngoài `GET /patrol/sessions` · ERP.* · mfeStdUrl · ship list từ `demoItems` · watermark process · typed CRUD new_page · gộp `tuan-kiem-mo-dot` / `tuan-kiem-so` vào slug này.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-phien-bff-endpoints.md`](cuc-phien-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-phien-action-tree.md`](cuc-phien-action-tree.md) | 7 tree + share |
| [`cuc-phien-real-data.md`](cuc-phien-real-data.md) | 6b real-data |

## § Source (CTX missing → web SSOT)

| Source | Cite |
|--------|------|
| Web page | `CucInspectListPage.tsx` · `data-testid=cuc-inspect` · rows code/route/plannedDate |
| Query entry | `zone` · `from` · `to` (URL) · `zoneCodeOf` → `zoneOrgCode` |
| Load helper | `inspectSessions.ts` · pageSize **500** · max 20 pages |
| Lookup | `lookupStatic.ts` · `CUC_LOOKUP_STATIC` keys `dash.inspect` `loadError` `retry` `route.empty` |
| Entry parent | `CucOpsPage.tsx` · `dashboardLinks.inspect` → `/cuc/phien?zone&from&to` |
| URL-MAP | `/cuc/phien` · slug `cuc-phien` · kind **list** · `GET /patrol/sessions` |
| API | `patrolSessionsEndpoint.getList` · `PATROL_TYPE_INSPECT` = `Tuần kiểm` |
| BE | `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` GET list |

## UI control — `#sc-cuc-phien` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| title | Tuần kiểm | Text | 16 | `LinmTopBar` title | LOOKUP `dash.inspect` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | pop → `cuc-van-hanh` |
| filterZone | zone · from · to | **QueryParams** (read-only) | label **13** / value **≥16** | entry contract | **không** `LinErpListFilterBar` trên page web · params từ parent |
| list | danh sách phiên | List | — | `LinmList` / LazyColumn | GET sessions |
| rowTitle | code \|\| route | Text | ≥16 | `LinmListRow` title | DTO `code` fallback `route` |
| rowMeta | route · plannedDate | Text | 13 | `LinmListRow` subtitle | `route` + ` · ` + `plannedDate` |
| empty | Chưa có đoạn tuyến tuần kiểm trong khu này. | EmptyChrome | ≥16 | empty state | LOOKUP `route.empty` |
| errorMsg | Không tải được số liệu. | Text | ≥16 | error block | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | 16 | `LinmSecondaryButton` | re-GET |
| loading | (busy) | Progress | — | chrome | `aria-busy` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Tuần kiểm | Text | * | LOOKUP | |
| zoneOrgCode | (khu code) | QueryText | * | URL `zone` → strip `khu:` | thiếu → error |
| fromDate | (từ ngày) | Date (query) | * | URL `from` | thiếu → error |
| toDate | (đến ngày) | Date (query) | * | URL `to` | thiếu → error |
| items[].code | mã phiên | Text | * | GET | title prefer |
| items[].route | tuyến | Text | * | GET | title fallback + meta |
| items[].plannedDate | ngày KH | DateText | | GET | meta suffix |
| empty | … | EmptyChrome | | 0 items | |
| error / retry | … | Text / Button | | catch / missing query | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface list · không segment. Entry `cuc-van-hanh` card «Tuần kiểm».

## § Demo dual

Cùng copy VN từ `CUC_LOOKUP_STATIC` · cùng `data-testid=cuc-inspect` / `#sc-cuc-phien` · cùng query `zone|from|to` · cùng row `code|route|plannedDate`. **Cấm** invent icon / FAB / row menu không có trên web.

## § Filter / toolbar (list pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** bar trên page — filter = query từ parent hub | giữ query entry · **cấm** invent full Kind B filter bar nếu web không có |
| Toolbar export | **không** Xuất Excel / Config trên page | **cấm** invent export |
| Grid Kind B full | **không** — mobile drilldown list đơn | list rows only · không DES-GRID CRUD |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | no | cần BFF GET · error + retry |
| map | no | |
| biometric | no | |
| push | no | |
| token | **yes** | auth surface dưới `/cuc/:khu/van-hanh` |

## Hành vi

| Case | UI |
|------|-----|
| Missing `zone`/`from`/`to` | error + Thử lại · **không** GET |
| Appear (query đủ) | GET list `patrolType=Tuần kiểm` · `zoneOrgCode` · date range · pageSize 500 (paginate đến hết / max 20) |
| 0 items | empty copy `route.empty` |
| 4xx/5xx | error `loadError` + retry |
| Tap row | **không** nav trên web — display only · **cấm** invent detail route trên slug này |
| Back | pop `cuc-van-hanh` |
| CTX missing | PO tạo `docs/context/features/cuc-phien.md` từ packet |

## UNCLEAR

**none** — web page + URL-MAP `GET /patrol/sessions` chốt list read-only.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-phien` / **list** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cuc-phien-bff-endpoints.md` |
| Action tree | `cuc-phien-action-tree.md` |
| Real-data | `cuc-phien-real-data.md` |
| Next | `/agent-po-mobile` |
| Open for PO | tạo CTX · AC query entry + list bind + empty/error · **không** AC CRUD/export trên owner |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T15:41:55.000Z |
| contentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
| sources | CucInspectListPage.tsx · inspectSessions.ts · PatrolSessionsController.cs · URL-MAP `/cuc/phien` |
