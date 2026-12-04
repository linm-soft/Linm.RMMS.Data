# Feature context — cuc-nghiem-thu-danh-sach

> **Slug:** `cuc-nghiem-thu-danh-sach` · **Wave:** Cục · Nghiệm thu · Danh sách  
> **Status:** data_analy · **packKind:** `list` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `AcceptListPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/nghiem-thu/danh-sach` · `data-testid=cuc-nghiem-thu-danh-sach` · zones `PH-01..05`  
> **Twin:** `/hoat-dong/nghiem-thu/danh-sach` · cùng page · slug `hoat-dong-nghiem-thu-danh-sach`  
> **Native:** iOS + Android · zone `#sc-cuc-nghiem-thu-danh-sach` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /patrol/nghiem-thu` · Mobile.Bff `mobile-bff/api/v1` · Patrol · **cấm ERP.***  
> **Lookup:** `ACCEPT_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** hub `cuc-nghiem-thu` · row `acceptList` / `acceptListSub`  
> **thisAction:** List RO nghiệm thu · search + pager · row → detail · **cấm** gộp detail / typed CRUD / invent Kind B filter / FAB Tạo

## 1. Mục tiêu

Màn **danh sách hồ sơ nghiệm thu** (read-only Cục): auth gate, search mã/tuyển/kết quả, `GET patrol/nghiem-thu` (`search`/`page`/`pageSize=20`), card hàng `code|route|status|resultCode|km`, empty/error/retry, pager. Row tap → detail sibling. Không create/edit/delete trên slug này · **cấm** invent filter Kind B / export / FAB Tạo (khác pack field `nghiem-thu`).

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `AcceptListPage` live |
| Cấm | invent path ≠ `patrol/nghiem-thu` · ERP.* · `demoItems` SSOT · mfeStdUrl · watermark · typed CRUD · invent export/config · gộp field create |
| Sibling | `cuc-nghiem-thu-danh-sach-detail` (row) · twin `hoat-dong-nghiem-thu-danh-sach` — enqueue `pending_confirm` · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-nghiem-thu-danh-sach` / `PH-01` | list full · dual | root section |
| title | Text | LOOKUP `accept.title` = Nghiệm thu |
| search `PH-02` | SearchText + submit Tìm | placeholder `accept.searchPh` · **không** invent LinErpListFilterBar Kind B |
| list `PH-03` | List cards | GET nghiem-thu · row code / route / status·result chips / KM |
| empty/error `PH-04` | EmptyChrome + retry | LOOKUP empty / loadError / retry |
| pager `PH-05` | Pagination | prev/next · `pageOf` · PAGE_SIZE **20** |
| navBack | Back | → hub `cuc-nghiem-thu` |

**tabs:** none · 1 surface list.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| search | local draft → GET `search` |
| items[].code / route / status / resultCode / kmFrom·kmTo | GET `patrol/nghiem-thu` |
| empty / error / retry | LOOKUP · 0 rows / fail |
| page / pageSize | pager · PAGE_SIZE **20** |

**offline:** error path · không hardcode list. **map:** none trên list. **progress:** none.

## 5. Out of scope

- Detail GET by id — `cuc-nghiem-thu-danh-sach-detail`
- POST/PUT/DELETE `patrol/nghiem-thu` — field pack / other owners
- Twin route body — share page · slug `hoat-dong-nghiem-thu-danh-sach`
- invent status/result Kind B filter · Xuất Excel · FAB Tạo · init-data UI bắt buộc trên list P1 (web không gọi)

## Cite

- `specs/_data-analy/cuc-nghiem-thu-danh-sach-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `AcceptListPage.tsx` · `lookupStatic.ts` · `paths.ts` · `AcceptHubPage.tsx`
- BE: `NghiemThuController` `[Route("api/v1/patrol/nghiem-thu")]` · Mobile.Bff catch-all / proxy

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T04:29:09.430Z` |
