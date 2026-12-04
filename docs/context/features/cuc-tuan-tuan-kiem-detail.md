# Context — cuc-tuan-tuan-kiem-detail (mobile · Cục tuần · Chi tiết phát hiện · `/cuc/tuan/tuan-kiem/:id`)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem-detail` |
| title | [Mobile] Chi tiết phát hiện tuần kiểm (Cục) |
| webPage | `PatrolInspectDetailPage` · MFE `Linm.Web.RMMS.Mobile` · `WebRmmsPhPatrolInspect` · route `/cuc/tuan/tuan-kiem/:id` |
| twin | `/hoat-dong/tuan/tuan-kiem/:id` → feature `hoat-dong-tuan-tuan-kiem-detail` · **same** detail component |
| parent | list `cuc-tuan-tuan-kiem` · `GET patrol/findings?sessionId=` |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · sheet · `GET /patrol/findings/{id}` |
| packKind | **`sheet`** |
| changeScope | `new_page` (greenfield native slug · **RO sheet** · **cấm** typed CRUD) |
| demo | **N/A** — live `PatrolInspectDetailPage` · **cấm** demo HTML SSOT |
| domain | **Patrol** — DOMAIN-MAP · **cấm ERP.*** |
| BE | `Linm.RMMS.WebService` · `PatrolFindingsController` `[Route("api/v1/patrol/findings")]` GET `{id}` |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android sheet · **cùng** BFF `patrol/findings/{id}` |
| webCommit | `142b799ba30aa781a97aacbedc82f6a7b3716cc5` (SCREEN-HISTORY) |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **sheet RO** chi tiết 1 phát hiện tuần kiểm: fields hide-null · empty/retry · back → list · auth gate |
| Persona | Cục / PH giám sát tuần kiểm |
| Entry | List `cuc-tuan-tuan-kiem` row → `patrolInspectDetailPath` · twin list `hoat-dong-tuan-tuan-kiem` |
| DoD P1 | Live `GET patrol/findings/{id}` · dual chrome VN · hide-null fields · **cấm** invent path · **cấm** mfeStdUrl · **cấm** POST/PUT/DELETE / recheck write trên slug |

## 2. Zones (ids · web PH-*)

| Id | Zone | Notes |
|----|------|-------|
| PH-10 | screen | `data-testid=cuc-tuan-tuan-kiem-detail` · `data-zone=PH-10` · `data-feature=web-rmms-ph-patrol-inspect` |
| fields | detailCard | Mã · Loại · Trạng thái · Hạng mục · KM · Phía · Phạm vi · Nguồn · Tuyến · Hạn xử lý · Mô tả — **hide-null** |
| empty / error | emptyState + errorRetry | `detailMiss` + **Thử lại** · toast `loadError` |
| loading | hint | `Đang tải…` |

**OUT:** create/edit/delete finding · recheck · feedback · assign · export · filter · ERP.* · invent path · mfeStdUrl · WebView · embed list

## 3. API live (cite URL-MAP)

| Method | Path | Notes |
|--------|------|-------|
| GET | `patrol/findings/{id}` | path `:id` Guid · decodeURIComponent · trim · thiếu id → failed **không** GET |

List findings / sessions / journal = **siblings** — **không** owner trên detail sheet.

**Cấm invent** `api/v1/cuc-tuan-tuan-kiem-detail` · typed CRUD new_page.

## 4. Dual chrome (iOS = Android labels)

| # | VN |
|---|-----|
| Title | Chi tiết phát hiện |
| Back | → list `patrolInspectListBase` (`/cuc/tuan/tuan-kiem` \| twin) |
| Loading | Đang tải… |
| Empty | Không tìm thấy phát hiện. |
| Error toast | Không tải được dữ liệu tuần kiểm. |
| Retry | Thử lại |
| Fields | Mã · Loại · Trạng thái · Hạng mục · KM · Phía · Phạm vi · Nguồn · Tuyến · Hạn xử lý · Mô tả |

## 5. Gaps

| ID | Note |
|----|------|
| CTX-01 | closed — Write this CTX |
| PEER-TWIN-01 | twin `hoat-dong-tuan-tuan-kiem-detail` = same surface · reuse · **cấm** fork DTO |
| PARENT-01 | back → `cuc-tuan-tuan-kiem` · **cấm** embed list |
| EMPTY-01 | miss / null / error + retry · **cấm** fake detail |
| HIDE-NULL-01 | empty value → **không** render field (web SSOT) · **cấm** invent `—` filler |

## Version meta

| Field | Value |
|-------|-------|
| generatedAt | `2026-11-19T02:41:47.000Z` |
| taskId | `task_654f9f30` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile feature=cuc-tuan-tuan-kiem-detail packKind=sheet -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T03:09:03.227Z` |
