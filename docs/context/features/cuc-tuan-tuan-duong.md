# Context — cuc-tuan-tuan-duong (mobile · Cục tuần · Tuần đường · `/cuc/tuan/tuan-duong`)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| title | [Mobile] Tuần đường (Cục) |
| webPage | `PatrolRoadListPage` · MFE `Linm.Web.RMMS.Mobile` · `WebRmmsPhPatrolRoad` · route `/cuc/tuan/tuan-duong` |
| twin | `/hoat-dong/tuan/tuan-duong` → feature `hoat-dong-tuan-tuan-duong` · **same** list component |
| peer | `patrol-history` (field history list · same `GET patrol/sessions`) · detail `cuc-tuan-tuan-duong-detail` |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · list · `GET /patrol/sessions` |
| packKind | **`list`** |
| changeScope | `new_page` (greenfield native slug · **RO list** · **cấm** typed CRUD) |
| demo | **N/A** — live `PatrolRoadListPage` · **cấm** demo HTML SSOT |
| domain | **Patrol** — DOMAIN-MAP · **cấm ERP.*** |
| BE | `Linm.RMMS.WebService` · `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android list · **cùng** BFF `patrol/sessions` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **list RO** phiên tuần đường theo Cục hub: search · rows mã/tuyến/status/ngày/người/KM · pager · tap → detail |
| Persona | Cục / PH giám sát tuần đường |
| Entry | Hub `cuc-tuan` (`/cuc/tuan`) · twin hub `/hoat-dong/tuan` |
| DoD P1 | Live `GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize` · empty/error + retry · dual chrome VN · **cấm** invent `api/v1/cuc-tuan-tuan-duong` · **cấm** mfeStdUrl · **cấm** POST/PUT/DELETE trên slug list |

## 2. Zones (ids · web PH-*)

| Id | Zone | Notes |
|----|------|-------|
| PH-01 | screen | `data-testid=cuc-tuan-tuan-duong` · packKind list |
| PH-02 | search | placeholder **Tìm mã / tuyến / người tuần** · submit **Tìm** → page=1 |
| PH-03 | list | rows `list.row` · code · route · status chip · Ngày tuần · Người tuần · KM |
| PH-04 | empty / error | empty copy · loadError + **Thử lại** |
| PH-05 | pager | Trước / Trang {page}/{total} / Sau · pageSize=20 |

**OUT:** create/edit/delete session · filter sheet phức tạp P1 · export toolbar · ERP.* · invent path · mfeStdUrl · WebView list

## 3. API live (cite URL-MAP)

| Method | Path | Query / notes |
|--------|------|----------------|
| GET | `patrol/sessions` | `patrolType=Tuần đường` · `search` · `page` · `pageSize` (20) |

Detail = sibling `GET patrol/sessions/{id}` trên slug `cuc-tuan-tuan-duong-detail` — **không** owner trên list.

**Cấm invent** `api/v1/cuc-tuan-tuan-duong` · typed CRUD new_page.

## 4. Dual chrome (iOS = Android labels)

| # | VN |
|---|-----|
| Title | Tuần đường |
| Back | → hub Cục tuần / hoạt động tuần |
| Search ph | Tìm mã / tuyến / người tuần |
| Search btn | Tìm |
| Empty | Không có phiên tuần đường phù hợp. |
| Error | Không tải được danh sách tuần đường. |
| Retry | Thử lại |
| Fields | Ngày tuần · Người tuần · KM |
| Pager | Trước · Sau · Trang {page}/{total} |

## 5. Gaps

| ID | Note |
|----|------|
| CTX-01 | closed — Write this CTX |
| PEER-TWIN-01 | twin `hoat-dong-tuan-tuan-duong` = same surface · reuse · **cấm** fork DTO |
| DETAIL-01 | row → `cuc-tuan-tuan-duong-detail` sibling · **cấm** embed sheet |
| EMPTY-01 | empty OK + retry · **cấm** fake rows |

## Version meta

| Field | Value |
|-------|-------|
| generatedAt | `2026-11-18T23:35:00.000Z` |
| taskId | `task_dd1d8417` |
| status | done |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T00:09:11.404Z` |
