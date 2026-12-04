# Control hint — cuc-nghiem-thu-danh-sach (mobile · Cục · Nghiệm thu danh sách)

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach` |
| title | Nghiệm thu |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live · **cấm** typed CRUD |
| status | **done** |
| taskId | `task_25e4ad79` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AcceptListPage.tsx` `data-testid=cuc-nghiem-thu-danh-sach` zones `PH-01..05` |
| ctx | `docs/context/features/cuc-nghiem-thu-danh-sach.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhAccept/AcceptListPage.tsx` |
| webRoute | `/cuc/nghiem-thu/danh-sach` · twin `/hoat-dong/nghiem-thu/danh-sach` |
| webCommit | `c534c6d54c9cb47ac503542bb6d2afd819be692e` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T03:42:46.000Z` |
| thisAction | **List RO patrol/nghiem-thu** · search + pager · row → detail · **cấm** gộp detail / typed CRUD / invent Kind B / FAB Tạo |

**Cấm:** invent API ngoài `GET /patrol/nghiem-thu` · ERP.* · mfeStdUrl · ship list từ `demoItems` · watermark · typed CRUD new_page · invent export/config · bind GET `{id}` trên list · gộp field `nghiem-thu` create.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-nghiem-thu-danh-sach-bff-endpoints.md`](cuc-nghiem-thu-danh-sach-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-nghiem-thu-danh-sach-action-tree.md`](cuc-nghiem-thu-danh-sach-action-tree.md) | 7 tree + share |
| [`cuc-nghiem-thu-danh-sach-real-data.md`](cuc-nghiem-thu-danh-sach-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AcceptListPage.tsx` · `data-testid=cuc-nghiem-thu-danh-sach` · `PH-01..05` · `data-feature=web-rmms-ph-accept` |
| Lookup | `lookupStatic.ts` · `ACCEPT_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `ACCEPT_PRODUCT` / twin / hub / login |
| Entry parent | `AcceptHubPage.tsx` · hub `cuc-nghiem-thu` · `acceptList` / `acceptListSub` |
| API | `patrolNghiemThuEndpoint.getList` · `NGHIEM_THU_BASE=/patrol/nghiem-thu` |
| BE | `NghiemThuController` `[Route("api/v1/patrol/nghiem-thu")]` GET list |
| BFF | Mobile.Bff catch-all → same resource · `mobile-bff/api/v1/patrol/nghiem-thu` |
| URL-MAP | `/cuc/nghiem-thu/danh-sach` · slug `cuc-nghiem-thu-danh-sach` · kind **list** · `GET /patrol/nghiem-thu` |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + AcceptListPage) | Surface |
|----|---------|--------------------------------|---------|
| GAP-MOB-CNT-LIST-01 | slug specs draft | Native route `/cuc/nghiem-thu/danh-sach` · same list RO | screen |
| GAP-MOB-CNT-DATA-01 | — | GET `patrol/nghiem-thu` · search/page/pageSize=20 | BFF |
| GAP-MOB-CNT-CRUD-01 | — | **cấm** typed CRUD new_page (list RO only) | pack |
| GAP-MOB-CNT-FILTER-01 | phone search form only | **cấm** invent Kind B filter / export / FAB Tạo | toolbar |

**OUT:** invent path · ERP.* · mfeStdUrl · `demoItems` · detail body · POST/PUT/DELETE · field create chrome.

## UI control — `#sc-cuc-nghiem-thu-danh-sach` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Nghiệm thu | Text | ≥16 | `LinmTopBar` title | LOOKUP `accept.title` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → hub `cuc-nghiem-thu` |
| search `PH-02` | Tìm mã / tuyến / kết quả | **SearchText** + submit | label **13** / field **≥16** | phone search form | LOOKUP `searchPh` / `searchBtn` · **không** LinErpListFilterBar Kind B |
| list `PH-03` | danh sách NT | List | — | `LinmList` / LazyColumn | GET nghiem-thu |
| row.code | Mã | Text | ≥16 | card primary | DTO `code` |
| row.route | Tuyến | Text | ≥16 | card title | `route` \|\| `code` \|\| `—` |
| row.status | Trạng thái | Chip / Text | 13 | chip | DTO `status` (web displayText) |
| row.result | Kết quả | Chip / Text | 13 | chip | DTO `resultCode` · ẩn nếu null/empty |
| row.km | KM: … | Text | 13 | meta | `chainageKmOnly(chainageSpanText(kmFrom,kmTo), route)` · LOOKUP `field.km` |
| empty `PH-04` | Không có hồ sơ nghiệm thu phù hợp. | EmptyChrome | ≥16 | empty | LOOKUP `accept.empty` + retry |
| error `PH-04` | Không tải được danh sách nghiệm thu. | Text | ≥16 | error | LOOKUP `loadError` + retry · Toast |
| btnRetry | Thử lại | Button | 16 | secondary | re-GET |
| loading | Đang tải… | Progress | — | chrome | LOOKUP `loading` |
| pager `PH-05` | Trang {page}/{total} | Pagination | 13 | prev/next | PAGE_SIZE **20** · LOOKUP `pageOf`/`prev`/`next` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Nghiệm thu | Text | * | LOOKUP | |
| search | Tìm kiếm | SearchText | | local → GET `search` | trim · reset page=1 |
| items[].code | Mã | Text | | GET | |
| items[].route | Tuyến | Text | | GET | title fallback code |
| items[].status | Trạng thái | Chip | | GET | raw/display |
| items[].resultCode | Kết quả | Chip | | GET | ẩn nếu empty |
| items[].kmFrom / kmTo | KM | Text | | GET | chainage helper |
| page / pageSize | phân trang | Pagination | * | GET | pageSize=20 |
| empty / error / retry | … | EmptyChrome / Text / Button | | 0 / fail | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface list · không segment. Entry từ hub `cuc-nghiem-thu` row «Nghiệm thu».

## § Demo dual

Cùng copy VN từ `ACCEPT_LOOKUP_STATIC` · cùng `data-testid=cuc-nghiem-thu-danh-sach` / `#sc-cuc-nghiem-thu-danh-sach` · cùng zones `PH-01..05` · cùng auth gate · cùng row fields. **Cấm** invent FAB Tạo / export / row-menu CRUD / Kind B filter không có trên web.

## § Filter / toolbar (list pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | phone search form `PH-02` (draft + submit Tìm) · **không** `LinErpListFilterBar` Kind B | giữ search form parity · **cấm** invent full Kind B / status·result cluster |
| Export / Config | **không** trên page | **cấm** invent |
| FAB / Tạo | **không** trên Cục list RO | **cấm** (field `nghiem-thu` = pack khác) |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | list RO |
| Camera | n/a | media = detail / field |
| Offline | yes | fail GET → empty + toast · **cấm** fake NT-* |
| Map | n/a | `map: none` |
| Biometric | n/a | |
| Push | n/a | |

## UNCLEAR

**none** — AcceptListPage + URL-MAP + NghiemThuController live · query P1 = search/page/pageSize=20.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| control-hint | **PASS** · file này |
| real-data | **PASS** · `cuc-nghiem-thu-danh-sach-real-data.md` |
| bff | **PASS** · `cuc-nghiem-thu-danh-sach-bff-endpoints.md` |
| action-tree | **PASS** · `cuc-nghiem-thu-danh-sach-action-tree.md` |
| next | `/agent-po-mobile` · autoApprove ON · dual prototype · **cấm** start trong task này |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |
| note | List RO only · siblings detail + twin pending_confirm |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:42:46.000Z |
| versionGate | ok |
| contentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| ctxHash | sha256:5a79ecf10d966ec2+99c4a6d1f602361047ce2380c850f4f2970db9bfb615212a |
| demoHash | N/A |
| webCommit | c534c6d54c9cb47ac503542bb6d2afd819be692e |
| taskId | `task_25e4ad79` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
