# Feature context — cuc-nghiem-thu-danh-sach-detail

> **Slug:** `cuc-nghiem-thu-danh-sach-detail` · **Wave:** Cục · Nghiệm thu · Chi tiết  
> **Status:** data_analy · **packKind:** `sheet` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `AcceptDetailPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/nghiem-thu/danh-sach/:id` · `data-testid=cuc-nghiem-thu-danh-sach-detail` · zone `PH-10`  
> **Twin:** `/hoat-dong/nghiem-thu/danh-sach/:id` · cùng page · slug `hoat-dong-nghiem-thu-danh-sach-detail`  
> **Native:** iOS + Android · zone `#sc-cuc-nghiem-thu-danh-sach-detail` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /patrol/nghiem-thu/{id}` · Mobile.Bff `mobile-bff/api/v1` · Patrol · **cấm ERP.***  
> **Lookup:** `ACCEPT_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** list `cuc-nghiem-thu-danh-sach` row → `acceptDetailPath`  
> **thisAction:** Sheet RO nghiệm thu · GET by id · hide-null fields · empty/retry · **cấm** write / scores editor / media gallery / typed CRUD

## 1. Mục tiêu

Màn **chi tiết hồ sơ nghiệm thu** (read-only Cục): auth gate, `GET patrol/nghiem-thu/{id}`, field RO (mã / mẫu / tuyến / KM / trạng thái / kết quả / ghi chú / thời gian / người / khu / hiện trường), hide-null, empty/error/retry. Back → list. Không PUT/POST/DELETE · **cấm** gộp field pack `nghiem-thu-detail` edit / scores / camera.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `AcceptDetailPage` live |
| Cấm | invent path ≠ `patrol/nghiem-thu/{id}` · ERP.* · `demoItems` SSOT · mfeStdUrl · watermark · typed CRUD · invent export · PUT/POST/DELETE · invent scores/media UI không có trên web AcceptDetail |
| Sibling | twin `hoat-dong-nghiem-thu-danh-sach-detail` — enqueue `pending_confirm` · **cấm** auto start |
| Parent | `cuc-nghiem-thu-danh-sach` list reuse |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-nghiem-thu-danh-sach-detail` / `PH-10` | sheet full · dual | root section |
| title | Text | LOOKUP `accept.detailTitle` = Chi tiết nghiệm thu |
| loading | Hint | LOOKUP `accept.loading` |
| empty/error `emptyState` | EmptyChrome + retry | LOOKUP `detailMiss` / `loadError` / `retry` |
| fields | DetailField RO | hide-null · DTO bind |
| navBack | Back | → list `acceptListBase` |

**tabs:** none · 1 surface sheet.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| path `:id` | decodeURIComponent · trim · thiếu → failed · **không** GET |
| code / template / route / km / status / result / resultNote | GET `{id}` |
| inspectedAt / workStartedAt / workEndedAt | GET · formatIctDisplay |
| assignee / zone / fieldInfo / note | GET · name\|\|code fallback |
| empty / error / retry | LOOKUP · null/404 / fail |

**offline:** error path · không hardcode NT-*. **map:** none. **progress:** none.

## 5. Out of scope

- List GET / search / pager — `cuc-nghiem-thu-danh-sach`
- POST/PUT/DELETE `patrol/nghiem-thu` — field pack / other
- scores[] / MediaIds gallery / GPS edit — **không** trên AcceptDetail web · pack `nghiem-thu-detail` khác
- Twin route body — share page · slug `hoat-dong-nghiem-thu-danh-sach-detail`
- invent Xuất Excel / FAB Sửa / init-data UI bắt buộc P1 (web không gọi)

## Cite

- `specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `AcceptDetailPage.tsx` · `lookupStatic.ts` · `paths.ts` · `AcceptListPage.tsx`
- BE: `NghiemThuController` `[Route("api/v1/patrol/nghiem-thu")]` GET `{id}` · Mobile.Bff catch-all / proxy

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T04:57:32.213Z` |
