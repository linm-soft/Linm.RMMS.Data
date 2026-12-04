# Context — cuc-tuan-tuan-duong-detail (mobile · Cục tuần · Chi tiết tuần đường · `/cuc/tuan/tuan-duong/:id`)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong-detail` |
| title | [Mobile] Chi tiết tuần đường (Cục) |
| webPage | `PatrolRoadDetailPage` · MFE `Linm.Web.RMMS.Mobile` · `WebRmmsPhPatrolRoad` · route `/cuc/tuan/tuan-duong/:id` |
| twin | `/hoat-dong/tuan/tuan-duong/:id` → feature `hoat-dong-tuan-tuan-duong-detail` · **same** detail component |
| parent | list `cuc-tuan-tuan-duong` · `GET patrol/sessions` |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · sheet · `GET /patrol/sessions/{id}` |
| packKind | **`sheet`** |
| changeScope | `new_page` (greenfield native slug · **RO sheet** · **cấm** typed CRUD) |
| demo | **N/A** — live `PatrolRoadDetailPage` · **cấm** demo HTML SSOT |
| domain | **Patrol** — DOMAIN-MAP · **cấm ERP.*** |
| BE | `Linm.RMMS.WebService` · `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` GET `{id}` |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android sheet · **cùng** BFF `patrol/sessions/{id}` |
| webCommit | `098479516d30287aa5f6f50b1a4e7afb66063207` (SCREEN-HISTORY) |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **sheet RO** chi tiết 1 phiên tuần đường: fields hide-null · empty/retry · back → list · auth gate |
| Persona | Cục / PH giám sát tuần đường |
| Entry | List `cuc-tuan-tuan-duong` row → `patrolRoadDetailPath` · twin list `hoat-dong-tuan-tuan-duong` |
| DoD P1 | Live `GET patrol/sessions/{id}` · dual chrome VN · hide-null fields · **cấm** invent path · **cấm** mfeStdUrl · **cấm** POST/PUT/DELETE / check-in write trên slug |

## 2. Zones (ids · web PH-*)

| Id | Zone | Notes |
|----|------|-------|
| PH-10 | screen | `data-testid=cuc-tuan-tuan-duong-detail` · `data-zone=PH-10` · `data-feature=web-rmms-ph-patrol-road` |
| fields | detailCard | Mã · Loại tuần · Tuyến · KM · Trạng thái · Ngày tuần · Bắt đầu · Người tuần · Khu · Điểm tuần · Phủ sóng · Ghi chú — **hide-null** (Field return null nếu empty) |
| empty / error | emptyState + errorRetry | `detailMiss` + **Thử lại** · toast `loadError` (web copy list) |
| loading | hint | `Đang tải…` |

**OUT:** create/edit/delete session · check-in POST · journal · plan-points · export · filter · ERP.* · invent path · mfeStdUrl · WebView · embed list

## 3. API live (cite URL-MAP)

| Method | Path | Notes |
|--------|------|-------|
| GET | `patrol/sessions/{id}` | path `:id` Guid · decodeURIComponent · trim · thiếu id → failed **không** GET |

List / nested check-ins / journal = **siblings** — **không** owner trên detail sheet.

**Cấm invent** `api/v1/cuc-tuan-tuan-duong-detail` · typed CRUD new_page.

## 4. Dual chrome (iOS = Android labels)

| # | VN |
|---|-----|
| Title | Chi tiết tuần đường |
| Back | → list `patrolRoadListBase` (`/cuc/tuan/tuan-duong` \| twin) |
| Loading | Đang tải… |
| Empty | Không tìm thấy phiên tuần đường. |
| Error toast | Không tải được danh sách tuần đường. (web LOOKUP `loadError`) |
| Retry | Thử lại |
| Fields | Mã · Loại tuần · Tuyến · KM · Trạng thái · Ngày tuần · Bắt đầu · Người tuần · Khu · Điểm tuần · Phủ sóng · Ghi chú |

## 5. Gaps

| ID | Note |
|----|------|
| CTX-01 | closed — Write this CTX |
| PEER-TWIN-01 | twin `hoat-dong-tuan-tuan-duong-detail` = same surface · reuse · **cấm** fork DTO |
| PARENT-01 | back → `cuc-tuan-tuan-duong` · **cấm** embed list |
| EMPTY-01 | miss / null / error + retry · **cấm** fake detail |
| HIDE-NULL-01 | empty value → **không** render field (web SSOT) · **cấm** invent `—` filler |

## Version meta

| Field | Value |
|-------|-------|
| generatedAt | `2026-11-19T00:50:00.000Z` |
| taskId | `task_c1659201` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile feature=cuc-tuan-tuan-duong-detail packKind=sheet -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T01:31:29.138Z` |
