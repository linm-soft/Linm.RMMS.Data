# Chi tiết góp ý — Feature Context (mobile sheet · web `/toi/gop-y/:id`)

> **Slug:** `toi-gop-y-detail` · **Module:** WebRmmsFeedback detail → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX PO · **sourceKind:** MFE `FeedbackDetailPage` · BY-URL `/toi/gop-y/:id`  
> **Kind:** **sheet** — read detail + admin status/reply · **cấm** typed CRUD / Kind A–G / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsFeedback/FeedbackDetailPage.tsx` · `URL-MAP` · `BY-URL` · `_data-analy/toi-gop-y-detail-*`  
> **Demo:** N/A · zone `FEEDBACK-DETAIL` · `data-phone-frame=430`  
> **API host:** `{BffPrefix=mobile-bff/api/v1` · Integration proxy · **cấm ERP.*** · **cấm** invent path  
> **Parent:** `toi-gop-y` row · **Siblings:** `toi-gop-y` · `toi-gop-y-moi` · **Peer P1:** `feedback` — **không** overwrite

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Sheet chi tiết góp ý: GET by id thật · media+pin read · admin confirm/reject/next/reply · back → list |
| Persona | Staff (read) · Linm Soft session (admin CTAs) |
| App hiện có | Web MFE `/toi/gop-y/:id` live · native pack greenfield |
| DoD | Dual SwiftUI + Compose · kit TopBar/Badge/Primary/ghost/ImageUpload/Toast · GET+POST status Integration |
| Align | Native only · **cấm** `mfeStdUrl` · **cấm** filter/export · **cấm** PUT/DELETE |
| API | GET `integration/feedbacks/{id}` · POST `…/{id}/status` · files · marks |

## 2. Design / UI (`FEEDBACK-DETAIL`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| pageTitle | Chi tiết góp ý | TopBar |
| screenName / body | Màn hình/tính năng · Nội dung | read · empty `—` |
| images | Hình ảnh đính kèm | hide empty · pin read-only |
| senderName / submittedAt / status | meta + badge | ICT · statusLabel |
| ticket* / timeline | Ticket + mốc | ẩn nếu !ticketId |
| reply* | Phản hồi + ảnh | ẩn nếu empty |
| btnCopy / btnReject / btnNext | Copy · Loại bỏ · action | admin Linm Soft only |
| confirmForm / replyForm | ticket* · replyText* · reply images 0–10 | POST status |
| detailError | Không tải được góp ý. | GET fail |
| statusFail | Không đổi được trạng thái | POST fail |

## 3. Data / BFF

| | |
|--|--|
| Prefix | `mobile-bff/api/v1` |
| Paths | GET `integration/feedbacks/{id}` · POST `…/{id}/status` · files commit/object · GET `incident/image-marks?photoId=` |
| Downstream | `AppFeedbacksController` GetById / ChangeStatus · FileService |
| OUT slug | list/create · PUT/DELETE · invent `api/v1/feedback` · `nhan-dan/gop-ys` · ERP.* |
| Doc GAP | URL-MAP thiếu cột id/status — cite live · SA align |

## 4. Status lifecycle (admin)

| From | Next CTA | Reject |
|------|----------|--------|
| `pending` / `sent` | confirm form → `confirmed` | yes |
| `confirmed` | `doing` | yes |
| `doing` | reply form → `done` | yes |
| `done` | reply nếu thiếu `replyBody` | no |
| `rejected` | — | — |

Non-admin / không Linm Soft → read-only · **không** copy/status/reply.

## 5. Cấm

- Invent path · ERP.* · mock GET/status 200 SSOT  
- Gộp list/moi/shell · overwrite peer `feedback` · citizen  
- Filter / export / search / PUT/DELETE trên slug  
- Admin chrome khi không Linm Soft session  

## 6. Links

| Artifact | Path |
|----------|------|
| control-hint | `specs/_data-analy/toi-gop-y-detail-control-hint.md` |
| real-data | `specs/_data-analy/toi-gop-y-detail-real-data.md` |
| bff | `specs/_data-analy/toi-gop-y-detail-bff-endpoints.md` |
| action-tree | `specs/_data-analy/toi-gop-y-detail-action-tree.md` |
| PO | `specs/toi-gop-y-detail/po/requirement.md` |
| parent CTX | `docs/context/features/toi-gop-y.md` |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T14:59:25.960Z` |
