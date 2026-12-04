# Góp ý hệ thống — Feature Context (mobile list · web `/toi/gop-y`)

> **Slug:** `toi-gop-y` · **Module:** WebRmmsFeedback list → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX PO · **sourceKind:** MFE `FeedbackListPage` · BY-URL `/toi/gop-y`  
> **Kind:** **list** — inbox góp ý · filter status · **cấm** typed CRUD / Kind A–G / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsFeedback/FeedbackListPage.tsx` · `URL-MAP` · `BY-URL` · `_data-analy/toi-gop-y-*`  
> **Demo:** N/A · zone `FEEDBACK-LIST` · `data-phone-frame=430`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · Integration proxy · **cấm ERP.*** · **cấm** invent path  
> **Parent:** `toi` `#meFeedback` · **Siblings:** `toi-gop-y-moi` · `toi-gop-y-detail` · **Peer P1:** `feedback` — **không** overwrite

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | List góp ý hệ thống: GET thật · chip status · CTA tạo mới · row → chi tiết |
| Persona | Tuần đường · Tuần kiểm · Quản lý · hiện trường (tab Tôi) |
| App hiện có | Web MFE `/toi/gop-y` live · native pack greenfield |
| DoD | Dual SwiftUI + Compose · kit LargeTitle/Primary/chips/ListRow/Badge · GET `integration/feedbacks` |
| Align | Native only · **cấm** `mfeStdUrl` · **cấm** search UI (GAP-F-TGY-02) · **cấm** export |
| API | GET `integration/feedbacks?page=1&pageSize=50[&status=]` only trên slug |

## 2. Design / UI (`FEEDBACK-LIST`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| pageTitle | Góp ý hệ thống | LargeTitle |
| btnNew | Gửi góp ý mới | → `toi-gop-y-moi` |
| statusFilter | Tất cả · Chờ xác nhận · Đã xác nhận · Đang thực hiện · Đã thực hiện · Loại bỏ | query `status` |
| listEmpty | Chưa có góp ý. | GET [] |
| listError | Không tải được danh sách góp ý. | GET fail |
| row.screenName | title | screenName\|\|code\|\|— |
| row.status | badge | statusLabel |
| row.senderName | Người gửi: … | optional |
| row.ticket* / confirmNote | meta | optional · ẩn empty |
| row.submittedAt | datetime ICT | empty `—` |

## 3. Data / BFF

| | |
|--|--|
| Prefix | `mobile-bff/api/v1` |
| Path | `GET integration/feedbacks` |
| Downstream | `AppFeedbacksController.GetList` · Integration |
| OUT slug | POST create · GET by id · status · files · search UI · export |

## 4. Cấm

- Invent `api/v1/feedback` · `nhan-dan/gop-ys` · ERP.* · mock SSOT  
- Gộp moi/detail/shell · overwrite peer `feedback` · citizen  
- Search box · export toolbar · write API trên list  

## 5. Links

| Artifact | Path |
|----------|------|
| control-hint | `specs/_data-analy/toi-gop-y-control-hint.md` |
| real-data | `specs/_data-analy/toi-gop-y-real-data.md` |
| bff | `specs/_data-analy/toi-gop-y-bff-endpoints.md` |
| action-tree | `specs/_data-analy/toi-gop-y-action-tree.md` |
| PO | `specs/toi-gop-y/po/requirement.md` |
| parent CTX | `docs/context/features/toi.md` |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T08:40:55.961Z` |
