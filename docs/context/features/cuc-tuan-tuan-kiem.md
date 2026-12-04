# Context — cuc-tuan-tuan-kiem (mobile · Cục tuần · Tuần kiểm · `/cuc/tuan/tuan-kiem`)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem` |
| title | [Mobile] Tuần kiểm (Cục) |
| webPage | `PatrolInspectListPage` · MFE `Linm.Web.RMMS.Mobile` · `WebRmmsPhPatrolInspect` · route `/cuc/tuan/tuan-kiem` |
| twin | `/hoat-dong/tuan/tuan-kiem` → feature `hoat-dong-tuan-tuan-kiem` · **same** list component |
| peer | field hub `tuan-kiem` · detail `cuc-tuan-tuan-kiem-detail` · sibling list `cuc-tuan-tuan-duong` |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · list · GET findings + sessions + reviewed-journal-lines |
| packKind | **`list`** |
| changeScope | `new_page` (greenfield native slug · **RO list** · **cấm** typed CRUD) |
| demo | **N/A** — live `PatrolInspectListPage` · **cấm** demo HTML SSOT |
| domain | **Patrol** — DOMAIN-MAP · **cấm ERP.*** |
| BE | `Linm.RMMS.WebService` · `PatrolSessionsController` · `PatrolFindingsController` |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android list · **cùng** BFF `patrol/*` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **list RO** tuần kiểm Cục: chọn phiên · search phát hiện · rows phiếu · nhật ký đã duyệt · pager · tap → detail |
| Persona | Cục / PH giám sát tuần kiểm |
| Entry | Hub `cuc-tuan` (`/cuc/tuan`) · twin hub `/hoat-dong/tuan` |
| DoD P1 | Live `GET patrol/sessions?patrolType=Tuần kiểm` → `GET patrol/findings?sessionId=` + `GET …/reviewed-journal-lines` · empty/error + retry · dual chrome VN · **cấm** invent `api/v1/cuc-tuan-tuan-kiem` · **cấm** findings-without-session · **cấm** mfeStdUrl · **cấm** write trên slug list |

## 2. Zones (ids · web PH-*)

| Id | Zone | Notes |
|----|------|-------|
| PH-01 | session picker | label **Phiên tuần kiểm** · options code · route · date · auto-select nếu 1 phiên |
| PH-02 | search + findings list | placeholder **Tìm mã / hạng mục / loại** · section **Phát hiện** · rows code/hangMuc/kind/status/KM/dueAt |
| PH-03 | journal | section **Nhật ký đã duyệt** · rows kind/narrative/review/at/km · **static** (không tap detail P1) |
| PH-04 | empty / error | needSession · empty findings · journalEmpty · loadError + **Thử lại** |
| PH-05 | pager | Trước / Trang {page}/{total} / Sau · pageSize=20 (findings) |

**OUT:** create/edit/delete finding · mở đợt · xác nhận đạt · ký sổ · export toolbar · ERP.* · invent path · mfeStdUrl · WebView list · findings GET không `sessionId`

## 3. API live (cite URL-MAP)

| Method | Path | Query / notes |
|--------|------|----------------|
| GET | `patrol/sessions` | `patrolType=Tuần kiểm` · page=1 · pageSize=50 (picker) |
| GET | `patrol/findings` | `sessionId` **bắt buộc** · page · pageSize=20 |
| GET | `patrol/sessions/{sessionId}/reviewed-journal-lines` | journal PH-03 |

Detail = sibling `GET patrol/findings/{id}` trên slug `cuc-tuan-tuan-kiem-detail` — **không** owner trên list.

**Cấm invent** `api/v1/cuc-tuan-tuan-kiem` · typed CRUD new_page.

## 4. Dual chrome (iOS = Android labels)

| # | VN |
|---|-----|
| Title | Tuần kiểm |
| Back | → hub Cục tuần / hoạt động tuần |
| Picker | Phiên tuần kiểm · Chọn phiên tuần kiểm |
| Search ph | Tìm mã / hạng mục / loại |
| Search btn | Tìm |
| Findings title | Phát hiện |
| Journal title | Nhật ký đã duyệt |
| Need session | Chọn phiên tuần kiểm để xem phát hiện. |
| Empty | Không có phát hiện phù hợp. |
| Journal empty | Chưa có dòng nhật ký đã duyệt. |
| Error | Không tải được dữ liệu tuần kiểm. |
| Retry | Thử lại |
| Fields | KM · Hạn xử lý · Thời điểm |
| Pager | Trước · Sau · Trang {page}/{total} |

## 5. Gaps

| ID | Note |
|----|------|
| CTX-01 | closed — Write this CTX (thiếu file trước packet) |
| PEER-TWIN-01 | twin `hoat-dong-tuan-tuan-kiem` = same surface · reuse · **cấm** fork DTO |
| DETAIL-01 | finding row → `cuc-tuan-tuan-kiem-detail` sibling · **cấm** embed sheet |
| SESSION-01 | **cấm** load findings khi chưa chọn sessionId |
| EMPTY-01 | empty OK + retry · **cấm** fake rows |

## Version meta

| Field | Value |
|-------|-------|
| generatedAt | `2026-11-19T02:05:54.000Z` |
| taskId | `task_5c7886be` |
| status | done |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T02:40:52.085Z` |
